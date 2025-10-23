import cv2
import numpy as np
from typing import List
from app.config import Config

async def extract_frames(video_path: str) -> List[np.ndarray]:
    """
    Extract and preprocess video frames.
    """
    cap = cv2.VideoCapture(video_path)
    frames = []
    
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
        # Preprocess: resize and normalize
        frame = cv2.resize(frame, Config.FRAME_SIZE)
        frame = frame / 255.0
        frames.append(frame)
    
    cap.release()
    return frames