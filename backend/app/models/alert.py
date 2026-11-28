
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func

from app.database import Base


class Alert(Base):
    __tablename__ = "alerts"

    id = Column(Integer, primary_key=True, index=True)

    product_id = Column(
        Integer,
        ForeignKey("products.id"),
        nullable=False
    )

    alert_type = Column(String(50), nullable=False)
    message = Column(String(255), nullable=False)
    severity = Column(String(20), default="medium")

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )
