import numpy as np
from typing import List, Dict

async def detect_objects(frame: np.ndarray) -> List[Dict]:
    """
    Perform object detection using YOLOv11s.
    Replace with actual model inference.
    """
    # Mock output (replace with real YOLOv11s inference)
    return [
        {"class": "vehicle", "bbox": [100, 100, 200, 200], "confidence": 0.95},
        {"class": "no_helmet", "bbox": [150, 120, 180, 150], "confidence": 0.92}
    ]