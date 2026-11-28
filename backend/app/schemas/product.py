from pydantic import BaseModel, ConfigDict
from datetime import date, datetime


class ProductCreate(BaseModel):
    product_name: str
    category: str
    brand: str | None = None
    batch_id: str
    manufacturing_date: date
    expiry_date: date
    storage_temperature: float | None = None
    storage_humidity: float | None = None


class ProductResponse(ProductCreate):
    id: int
    created_at: datetime | None = None

    model_config = ConfigDict(from_attributes=True)