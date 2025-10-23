from fastapi import APIRouter, WebSocket
from app.utils.video_processor import extract_frames
from app.models.yolo import detect_objects
from app.models.deepsort import track_objects
from app.config import Config
import cv2
import asyncio
import logging

router = APIRouter()

@router.websocket("/tracking")
async def websocket_tracking(websocket: WebSocket):
    await websocket.accept()
    try:
        video_path = os.path.join(Config.VIDEO_DIR, "sample_traffic.mp4")
        frames = await extract_frames(video_path)
        
        for frame in frames:
            detections = await detect_objects(frame)
            tracked_objects = await track_objects(detections, frame)
            
            await websocket.send_json({
                "tracked_objects": tracked_objects
            })
            
            await asyncio.sleep(0.033)  # Simulate 30 FPS
        
    except Exception as e:
        logging.error(f"WebSocket error: {e}")
    finally:
        await websocket.close()