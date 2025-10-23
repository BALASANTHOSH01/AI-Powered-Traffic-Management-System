from pydantic import BaseModel
from typing import Dict, List

class Violation(BaseModel):
    frame_idx: int
    violation_type: str
    vehicle_id: str
    image_url: str
    details: Dict