
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Float
from sqlalchemy.sql import func

from app.database import Base


class WasteRecord(Base):
    __tablename__ = "waste_records"

    id = Column(Integer, primary_key=True, index=True)

    product_id = Column(
        Integer,
        ForeignKey("products.id"),
        nullable=False
    )

    quantity = Column(Integer, nullable=False)
    reason = Column(String(100), nullable=False)
    estimated_loss = Column(Float, default=0.0)

    recorded_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
