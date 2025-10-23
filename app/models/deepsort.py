from typing import List, Dict
import numpy as np

async def track_objects(detections: List[Dict], frame: np.ndarray) -> List[Dict]:
    """
    Track objects across frames using DeepSORT.
    Replace with actual DeepSORT inference.
    """
    # Mock output: assign track IDs
    for i, det in enumerate(detections):
        det["track_id"] = f"track_{i}"
    return detections