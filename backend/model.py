from pydantic import BaseModel
from enum import Enum
from datetime import datetime
from typing import Optional


class BottleType(str, Enum):
    PLASTIC = "plastic"
    GLASS = "glass"
    METAL = "metal"


class Bottle(BaseModel):
    id: Optional[int] = None
    user_id: str
    type: BottleType
    brand: str
    deposit_value: float
    barcode: str
    timestamp: datetime
    refunded: bool = False