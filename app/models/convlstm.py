from typing import List
import numpy as np

async def analyze_motion(frames: List[np.ndarray]) -> str:
    """
    Analyze motion sequences using ConvLSTM.
    Replace with actual ConvLSTM inference.
    """
    return "erratic_driving_detected" if len(frames) > 5 else "normal"