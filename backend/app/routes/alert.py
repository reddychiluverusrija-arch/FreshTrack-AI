
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.models.alert import Alert
from app.models.sensor_reading import SensorReading

from app.services.shelf_life import calculate_shelf_life
from app.services.sensor_analysis import analyze_storage_conditions

router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"]
)


# API 1: Generate alerts for a product
@router.post("/check/{product_id}")
def check_product_alerts(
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

    generated_alerts = []

    # Check expiry date
    shelf_life = calculate_shelf_life(
        product.manufacturing_date,
        product.expiry_date
    )

    if shelf_life["status"] == "Expired":
        alert_type = "Expiry"
        message = "Product has expired"
        severity = "high"

    elif shelf_life["status"] == "Critical":
        alert_type = "Expiry"
        message = "Product is close to expiry"
        severity = "high"

    elif shelf_life["status"] == "Warning":
        alert_type = "Expiry"
        message = "Product expiry is approaching"
        severity = "medium"

    else:
        alert_type = None

    if alert_type:
        alert = Alert(
            product_id=product_id,
            alert_type=alert_type,
            message=message,
            severity=severity
        )

        db.add(alert)
        generated_alerts.append(message)

    # Check latest sensor reading
    latest_reading = db.query(SensorReading).filter(
        SensorReading.product_id == product_id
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

            alert = Alert(
                product_id=product_id,
                alert_type="Storage",
                message="High storage condition risk detected",
                severity="high"
            )

            db.add(alert)
            generated_alerts.append(
                "High storage condition risk detected"
            )

    db.commit()

    return {
        "product_name": product.product_name,
        "generated_alerts": generated_alerts,
        "message": "Alert check completed successfully"
    }

# API 2: Get all alerts for a product
@router.get("/product/{product_id}")
def get_product_alerts(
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

    alerts = db.query(Alert).filter(
        Alert.product_id == product_id
    ).order_by(
        Alert.created_at.desc()
    ).all()

    return [
        {
            "id": alert.id,
            "product_id": alert.product_id,
            "alert_type": alert.alert_type,
            "message": alert.message,
            "severity": alert.severity,
            "created_at": alert.created_at
        }
        for alert in alerts
    ]
