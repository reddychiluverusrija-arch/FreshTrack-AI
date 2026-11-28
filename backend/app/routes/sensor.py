
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.models.sensor_reading import SensorReading

router = APIRouter(
    prefix="/sensors",
    tags=["IoT Sensors"]
)


# API 1: Record sensor reading
@router.post("/{product_id}/readings")
def add_sensor_reading(
    product_id: int,
    temperature: float,
    humidity: float,
    db: Session = Depends(get_db)
):

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    reading = SensorReading(
        product_id=product_id,
        temperature=temperature,
        humidity=humidity
    )

    db.add(reading)
    db.commit()
    db.refresh(reading)

    return {
        "message": "Sensor reading recorded successfully",
        "product_id": product_id,
        "temperature": reading.temperature,
        "humidity": reading.humidity,
        "recorded_at": reading.recorded_at
    }

# API 2: Get all sensor readings for a product
@router.get("/{product_id}/readings")
def get_sensor_readings(
    product_id: int,
    db: Session = Depends(get_db)
):

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    readings = db.query(SensorReading).filter(
        SensorReading.product_id == product_id
    ).order_by(
        SensorReading.recorded_at.desc()
    ).all()

    return readings

