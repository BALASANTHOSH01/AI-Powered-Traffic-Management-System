from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
from app.utils.video_processor import extract_frames
from app.utils.audio_processor import extract_audio
from app.models.yolo import detect_objects
from app.models.deepsort import track_objects
from app.models.convlstm import analyze_motion
from app.models.slowfast import recognize_action
from app.models.yamnet import detect_audio_events
from app.utils.imagekit_uploader import ImageKitUploader
from app.utils.db import Database
from app.config import Config
import aiohttp
import cv2
import numpy as np
import os
import logging
from pathlib import Path

router = APIRouter()

@router.post("/process-video")
async def process_video(file: UploadFile = File(None)):
    try:
        video_path = os.path.join(Config.VIDEO_DIR, "sample_traffic.mp4")
        audio_path = os.path.join(Config.OUTPUT_DIR, "audio.wav")
        
        # Ensure directories exist
        os.makedirs(Config.VIDEO_DIR, exist_ok=True)
        os.makedirs(Config.OUTPUT_DIR, exist_ok=True)
        
        # Download sample video if no file uploaded
        if file:
            video_path = os.path.join(Config.VIDEO_DIR, file.filename)
            with open(video_path, "wb") as f:
                f.write(await file.read())
        else:
            async with aiohttp.ClientSession() as session:
                async with session.get(Config.SAMPLE_VIDEO_URL) as resp:
                    if resp.status == 200:
                        with open(video_path, "wb") as f:
                            f.write(await resp.read())
                    else:
                        raise Exception("Failed to download sample video")
        
        # Extract audio
        await extract_audio(video_path, audio_path)
        
        # Process audio with YAMNet
        audio_event = await detect_audio_events(audio_path)
        
        # Process video
        frames = await extract_frames(video_path)
        violations = []
        frame_buffer = []
        imagekit_uploader = ImageKitUploader()
        db = Database(Config.DB_PATH)
        
        for idx, frame in enumerate(frames):
            frame_buffer.append(frame)
            
            # Process every 5th frame
            if idx % 5 == 0 and frame_buffer:
                # Detect objects
                detections = await detect_objects(frame_buffer[-1])
                tracked_objects = await track_objects(detections, frame_buffer[-1])
                motion_result = await analyze_motion(frame_buffer[-min(5, len(frame_buffer)):])
                action_result = await recognize_action(frame_buffer[-min(5, len(frame_buffer)):])
                
                # Check for violations
                for det in tracked_objects:
                    violation_type = None
                    if det["class"] == "no_helmet":
                        violation_type = "helmet_non_compliance"
                    elif motion_result == "erratic_driving_detected":
                        violation_type = "erratic_driving"
                    elif action_result == "signal_jumping_detected":
                        violation_type = "signal_jumping"
                    
                    if violation_type:
                        # Save frame to ImageKit
                        temp_file = os.path.join(Config.OUTPUT_DIR, f"violation_{idx}.jpg")
                        cv2.imwrite(temp_file, (frame_buffer[-1] * 255).astype(np.uint8))
                        image_url = await imagekit_uploader.upload_image(temp_file, f"violation_{idx}.jpg")
                        
                        # Log to database
                        await db.log_violation(
                            violation_type=violation_type,
                            vehicle_id=det.get("track_id", "unknown"),
                            image_url=image_url,
                            details=det
                        )
                        
                        violations.append({
                            "frame_idx": idx,
                            "violation_type": violation_type,
                            "vehicle_id": det.get("track_id", "unknown"),
                            "image_url": image_url,
                            "details": det
                        })
                
                # Clear buffer
                frame_buffer = frame_buffer[-5:]
        
        return JSONResponse({
            "status": "success",
            "violations": violations,
            "audio_event": audio_event
        })
    except Exception as e:
        logging.error(f"Error processing video: {e}")
        return JSONResponse({"status": "error", "message": str(e)}, status_code=500)