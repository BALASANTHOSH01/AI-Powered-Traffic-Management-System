import cv2
import numpy as np

def preprocess_frames(frames, output_size=(320, 320)):
    processed_frames = []
    for frame in frames:
        if frame is None:
            continue
        # Resize for efficiency
        frame = cv2.resize(frame, output_size)
        # Normalize to [0, 1]
        frame = frame.astype(np.float32) / 255.0
        processed_frames.append(frame)
    return np.array(processed_frames) if processed_frames else None