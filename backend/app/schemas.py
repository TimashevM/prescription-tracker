from datetime import datetime
from pydantic import BaseModel, Field

class PrescriptionCreate(BaseModel):
    medication_name: str = Field(min_length=1, max_length=100)
    duration: int = Field(ge=1)
    expiration_date: str = Field(max_length=10)

class PrescriptionOut(BaseModel):
    id: int
    medication_name: str
    duration: int
    expiration_date: str
    created_at: datetime
    model_config = {"from_attributes": True}