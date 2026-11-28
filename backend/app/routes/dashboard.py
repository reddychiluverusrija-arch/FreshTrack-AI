from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.models.inventory import Inventory
from app.models.waste_record import WasteRecord
from app.models.sensor_reading import SensorReading

from app.services.shelf_life import calculate_shelf_life
from app.services.sensor_analysis import analyze_storage_conditions
router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard Analytics"]
)
@router.get("/summary")
def get_dashboard_summary(db: Session = Depends(get_db)):

    # Get all products
    products = db.query(Product).all()

    # Initialize counters
    total_products = len(products)
    fresh_products = 0
    warning_products = 0
    critical_products = 0
    expired_products = 0
    high_risk_products = 0

    # Analyze each product
    for product in products:

        shelf_life = calculate_shelf_life(
            product.manufacturing_date,
            product.expiry_date
        )

        status = shelf_life["status"]

        if status == "Fresh":
            fresh_products += 1
        elif status == "Warning":
            warning_products += 1
        elif status == "Critical":
            critical_products += 1
        elif status == "Expired":
            expired_products += 1

        # Check latest sensor reading
        latest_reading = db.query(SensorReading).filter(
            SensorReading.product_id == product.id
        ).order_by(
            SensorReading.recorded_at.desc()
        ).first()

        if latest_reading:
            storage = analyze_storage_conditions(
                product.category,
                latest_reading.temperature,
                latest_reading.humidity
            )

            if storage["storage_status"] == "High Risk":
                high_risk_products += 1
                    # Calculate total inventory stock
    inventory_items = db.query(Inventory).all()

    total_stock = sum(
        item.quantity for item in inventory_items
    )

    # Calculate food waste and estimated loss
    waste_records = db.query(WasteRecord).all()

    total_waste_quantity = sum(
        waste.quantity for waste in waste_records
    )

    total_waste_loss = sum(
        waste.estimated_loss for waste in waste_records
    )

    return {
        "total_products": total_products,
        "fresh_products": fresh_products,
        "warning_products": warning_products,
        "critical_products": critical_products,
        "expired_products": expired_products,
        "high_risk_products": high_risk_products,
        "total_stock": total_stock,
        "total_waste_quantity": total_waste_quantity,
        "total_waste_loss": round(total_waste_loss, 2)
    }