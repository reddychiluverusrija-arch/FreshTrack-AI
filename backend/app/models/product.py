
from sqlalchemy import Column, Integer, String, Float, Date, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    product_name = Column(String(100), nullable=False)
    category = Column(String(50), nullable=False)
    brand = Column(String(100))
    batch_id = Column(String(50), unique=True, nullable=False)
    manufacturing_date = Column(Date, nullable=False)
    expiry_date = Column(Date, nullable=False)
    storage_temperature = Column(Float)
    storage_humidity = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
