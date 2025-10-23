import cv2
import threading
import queue
import time
import numpy as np
import logging
import os
from service.preprocessing import preprocess_frames
from utils.cloud_storage import upload_image_to_r2, upload_video_to_r2
from utils.model_utils import load_models
from pymongo import MongoClient

logger = logging.getLogger(__name__)

class VideoProcessor:
    def __init__(self, video_path):
        self.cap = None
        self.reconnect_video(video_path)
        self.yolo, self.convlstm, self.slowfast, self.openpose, self.yamnet, self.deepsort, self.lstm_autoencoder = load_models()
        self.frame_queue = queue.Queue(maxsize=10)
        self.running = False
        self.mongo_client = MongoClient(os.getenv("MONGO_URI"))
        self.db = self.mongo_client["traffic_violations"]
        self.violations = self.db["violations"]
        self.fps = self.cap.get(cv2.CAP_PROP_FPS) if self.cap.isOpened() else 30.0
        self.frame_width = int(self.cap.get(cv2.CAP_PROP_FRAME_WIDTH))
        self.frame_height = int(self.cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
        self.frame_buffer = []  # For temporal analysis
        self.violation_buffer = []  # For video segments
        self.last_violation_time = 0
        logger.info(f"Video initialized for {video_path}")

    def reconnect_video(self, video_path):
        max_retries = 5
        for attempt in range(max_retries):
            try:
                self.cap = cv2.VideoCapture(video_path)
                if self.cap.isOpened():
                    return
            except Exception as e:
                logger.warning(f"Attempt {attempt + 1}/{max_retries} failed: {e}")
            time.sleep(2)
        logger.error(f"Failed to connect to {video_path}")

    def capture_frames(self):
        while self.running:
            if not self.cap or not self.cap.isOpened():
                self.reconnect_video(os.getenv("VIDEO_PATHS").split(",")[int(os.getenv("CAMERA_ID", "0"))])
            ret, frame = self.cap.read()
            if not ret:
                self.reconnect_video(os.getenv("VIDEO_PATHS").split(",")[int(os.getenv("CAMERA_ID", "0"))])
                continue
            self.frame_buffer.append(frame)
            if len(self.frame_buffer) > 10:  # Limit to 10 frames
                self.frame_buffer.pop(0)
            if not self.frame_queue.full():
                self.frame_queue.put(frame)
            time.sleep(0.001)

    def process_frames(self):
        while self.running:
            if self.frame_queue.empty():
                time.sleep(0.001)
                continue
            frame = self.frame_queue.get()
            start_time = time.time()

            processed_frame = preprocess_frames([frame], output_size=(320, 320))[0]
            if processed_frame is None:
                continue

            # YOLO Detection (Vehicle & Helmet)
            results = self.yolo(processed_frame, imgsz=320, conf=0.5)
            violation_detected = False
            for result in results[0].boxes.data:
                x1, y1, x2, y2, conf, cls = result
                x1, y1, x2, y2 = map(int, [x1 * (self.frame_width / 320), y1 * (self.frame_height / 320), x2 * (self.frame_width / 320), y2 * (self.frame_height / 320)])
                label = self.yolo.names[int(cls)]
                cv2.rectangle(frame, (x1, y1), (x2, y2), (0, 255, 0), 2)
                cv2.putText(frame, f"{label} {conf:.2f}", (x1, y1-10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

                if label in ["helmet_noncompliance", "speeding"]:
                    violation_detected = True
                    plate_region = frame[y1:y2, x1:x2]
                    image_url = upload_image_to_r2(plate_region, f"violation_{label}_{time.time()}.jpg")
                    violation = {
                        "type": label,
                        "location": (x1, y1),
                        "confidence": float(conf),
                        "timestamp": datetime.now().isoformat(),
                        "image_url": image_url
                    }
                    self.violations.insert_one(violation)
                    self.violation_buffer.append((frame.copy(), violation))  # Store frame for video

            # Accident Detection (YOLOv11 + ConvLSTM)
            if len(self.frame_buffer) == 5:  # Reduced to 5 frames for speed
                seq = preprocess_frames(self.frame_buffer, output_size=(320, 320))
                pred = self.convlstm.predict(seq.reshape(1, 5, 320, 320, 3))
                if pred[0][0] > 0.5:
                    violation_detected = True
                    image_url = upload_image_to_r2(self.frame_buffer[-1], f"accident_{time.time()}.jpg")
                    violation = {
                        "type": "accident",
                        "location": (0, 0),
                        "confidence": 0.9,
                        "timestamp": datetime.now().isoformat(),
                        "image_url": image_url
                    }
                    self.violations.insert_one(violation)
                    self.violation_buffer.append((self.frame_buffer[-1].copy(), violation))

            # Suspicious Activity (SlowFast)
            if len(self.frame_buffer) == 5:
                video_clip = torch.tensor(np.array(self.frame_buffer)).permute(0, 3, 1, 2).float()
                pred = self.slowfast(video_clip.unsqueeze(0))
                if torch.max(pred) > 0.5:
                    violation_detected = True
                    image_url = upload_image_to_r2(self.frame_buffer[-1], f"suspicious_{time.time()}.jpg")
                    violation = {
                        "type": "suspicious_activity",
                        "location": (0, 0),
                        "confidence": float(torch.max(pred)),
                        "timestamp": datetime.now().isoformat(),
                        "image_url": image_url
                    }
                    self.violations.insert_one(violation)
                    self.violation_buffer.append((self.frame_buffer[-1].copy(), violation))

            # Weapon Detection (YOLOv11 + OpenPose)
            if any(label in ["knife", "gun"] for label in self.yolo.names):
                pose = self.openpose(processed_frame)
                if pose is not None and any(p[2] > 0.5 for p in pose):  # Simplified pose check
                    violation_detected = True
                    image_url = upload_image_to_r2(frame[y1:y2, x1:x2], f"weapon_{time.time()}.jpg")
                    violation = {
                        "type": "weapon_detected",
                        "location": (x1, y1),
                        "confidence": conf,
                        "timestamp": datetime.now().isoformat(),
                        "image_url": image_url
                    }
                    self.violations.insert_one(violation)
                    self.violation_buffer.append((frame[y1:y2, x1:x2].copy(), violation))

            # Scream Detection (YAMNet)
            # Placeholder for audio; assumes audio extraction
            audio_data = None  # Replace with actual audio capture
            if audio_data is not None:
                scores, _, _ = self.yamnet(audio_data)
                if scores[:, 934] > 0.5:  # Scream class
                    violation_detected = True
                    image_url = upload_image_to_r2(frame, f"scream_{time.time()}.jpg")
                    violation = {
                        "type": "scream",
                        "location": (0, 0),
                        "confidence": float(scores[:, 934][0]),
                        "timestamp": datetime.now().isoformat(),
                        "image_url": image_url
                    }
                    self.violations.insert_one(violation)
                    self.violation_buffer.append((frame.copy(), violation))

            # Loitering Detection (DeepSORT + LSTM)
            tracks = self.deepsort.update(results)
            for track in tracks:
                pos_data = np.array([t[:2] for t in track.history])
                if len(pos_data) > 5:
                    pred = self.lstm_autoencoder.predict(pos_data.reshape(1, -1, 2))
                    if np.mean((pos_data - pred.reshape(-1, 2))**2) > 0.1:
                        violation_detected = True
                        image_url = upload_image_to_r2(frame, f"loitering_{time.time()}.jpg")
                        violation = {
                            "type": "loitering",
                            "location": track[:2],
                            "confidence": 0.8,
                            "timestamp": datetime.now().isoformat(),
                            "image_url": image_url
                        }
                        self.violations.insert_one(violation)
                        self.violation_buffer.append((frame.copy(), violation))

            # Store video segment on violation
            if violation_detected and time.time() - self.last_violation_time > 5:  # Avoid frequent saves
                if len(self.violation_buffer) > 0:
                    video_url = upload_video_to_r2([f for f, _ in self.violation_buffer], f"violation_video_{time.time()}.avi")
                    for _, violation in self.violation_buffer:
                        self.violations.update_one({"timestamp": violation["timestamp"]}, {"$set": {"video_url": video_url}})
                    self.violation_buffer = []
                    self.last_violation_time = time.time()

            end_time = time.time()
            fps_display = 1 / (end_time - start_time)
            cv2.putText(frame, f"FPS: {fps_display:.2f}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 0, 255), 2)

            ret, buffer = cv2.imencode(".jpg", cv2.resize(frame, (self.frame_width, self.frame_height)))
            yield (b'--frame\r\n' + b'Content-Type: image/jpeg\r\n\r\n' + buffer.tobytes() + b'\r\n')

    def start(self):
        self.running = True
        self.capture_thread = threading.Thread(target=self.capture_frames)
        self.capture_thread.daemon = True
        self.capture_thread.start()
        logger.info("Video processing started.")

    def stop(self):
        self.running = False
        if self.cap:
            self.cap.release()
        if self.mongo_client:
            self.mongo_client.close()
        logger.info("Video processing stopped.")

    def get_frame_generator(self):
        return self.process_frames()
