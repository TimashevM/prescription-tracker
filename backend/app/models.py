from sqlalchemy import String, Integer, DateTime, func, Column
from app.database import Base

class Prescription(Base):
    __tablename__ = "prescriptionsfuckoff"

    id = Column(Integer, primary_key=True, autoincrement=True)
    medication_name = Column(String(100), nullable=False)
    duration = Column(Integer, nullable=False)
    expiration_date = Column(String(10), nullable=False)
    created_at = Column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )