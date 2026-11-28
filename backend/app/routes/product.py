from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.schemas.product import ProductCreate, ProductResponse
from app.services.shelf_life import calculate_shelf_life
from app.models.sensor_reading import SensorReading
from app.services.sensor_analysis import analyze_storage_conditions
router = APIRouter(
    prefix="/products",
    tags=["Products"]
)


@router.post("/", response_model=ProductResponse)
def create_product(product: ProductCreate, db: Session = Depends(get_db)):

    existing_product = db.query(Product).filter(
        Product.batch_id == product.batch_id
    ).first()

    if existing_product:
        raise HTTPException(
            status_code=400,
            detail="Batch ID already exists"
        )

    new_product = Product(**product.model_dump())

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return new_product
@router.get("/", response_model=list[ProductResponse])
def get_products(db: Session = Depends(get_db)):

    products = db.query(Product).all()

    return products
# API 3: Calculate product shelf life
@router.get("/{product_id}/shelf-life")
def get_product_shelf_life(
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

    result = calculate_shelf_life(
        product.manufacturing_date,
        product.expiry_date
    )

    return {
        "product_name": product.product_name,
        "batch_id": product.batch_id,
        **result
    }

# API 4: Combined freshness analysis
@router.get("/{product_id}/freshness-analysis")
def get_freshness_analysis(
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

    latest_reading = db.query(SensorReading).filter(
        SensorReading.product_id == product_id
    ).order_by(
        SensorReading.recorded_at.desc()
    ).first()

    if not latest_reading:
        raise HTTPException(
            status_code=404,
            detail="No sensor readings available"
        )

    shelf_life_result = calculate_shelf_life(
        product.manufacturing_date,
        product.expiry_date
    )

    storage_result = analyze_storage_conditions(
        product.category,
        latest_reading.temperature,
        latest_reading.humidity
    )

    return {
        "product_name": product.product_name,
        "batch_id": product.batch_id,
        "shelf_life_analysis": shelf_life_result,
        "storage_analysis": storage_result,
        "latest_temperature": latest_reading.temperature,
        "latest_humidity": latest_reading.humidity
    }
# API 5: Product traceability
@router.get("/{product_id}/traceability")
def get_product_traceability(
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

    shelf_life = calculate_shelf_life(
        product.manufacturing_date,
        product.expiry_date
    )

    latest_reading = db.query(SensorReading).filter(
        SensorReading.product_id == product_id
    ).order_by(
        SensorReading.recorded_at.desc()
    ).first()

    storage_details = None

    if latest_reading:
        storage_details = analyze_storage_conditions(
            product.category,
            latest_reading.temperature,
            latest_reading.humidity
        )

    return {
        "product_details": {
            "product_name": product.product_name,
            "brand": product.brand,
            "category": product.category,
            "batch_id": product.batch_id,
            "manufacturing_date": product.manufacturing_date,
            "expiry_date": product.expiry_date
        },
        "shelf_life": shelf_life,
        "latest_storage_reading": {
            "temperature": latest_reading.temperature,
            "humidity": latest_reading.humidity
        } if latest_reading else None,
        "storage_analysis": storage_details
    }