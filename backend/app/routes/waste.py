from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.models.inventory import Inventory

from app.database import get_db
from app.models.product import Product
from app.models.waste_record import WasteRecord

router = APIRouter(
    prefix="/waste",
    tags=["Waste Management"]
)

# API 1: Record food waste
@router.post("/{product_id}")
def record_waste(
    product_id: int,
    quantity: int,
    reason: str,
    cost_per_unit: float,
    db: Session = Depends(get_db)
):
    if quantity <= 0 or cost_per_unit < 0:
        raise HTTPException(
            status_code=400,
            detail="Quantity must be positive and cost cannot be negative"
        )

    product = db.query(Product).filter(
        Product.id == product_id
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    inventory = db.query(Inventory).filter(
        Inventory.product_id == product_id
    ).first()

    if not inventory or inventory.quantity < quantity:
        raise HTTPException(
            status_code=400,
            detail="Insufficient inventory quantity"
        )

    estimated_loss = quantity * cost_per_unit

    waste = WasteRecord(
        product_id=product_id,
        quantity=quantity,
        reason=reason,
        estimated_loss=estimated_loss
    )

    inventory.quantity -= quantity

    db.add(waste)
    db.commit()
    db.refresh(waste)

    return {
        "message": "Food waste recorded successfully",
        "product_name": product.product_name,
        "wasted_quantity": quantity,
        "reason": reason,
        "estimated_loss": estimated_loss,
        "remaining_stock": inventory.quantity
    }
# API 2: Get all waste records
@router.get("/")
def get_waste_records(db: Session = Depends(get_db)):

    waste_records = db.query(WasteRecord).order_by(
        WasteRecord.recorded_at.desc()
    ).all()

    result = []

    for waste in waste_records:
        product = db.query(Product).filter(
            Product.id == waste.product_id
        ).first()

        result.append({
            "waste_id": waste.id,
            "product_name": product.product_name,
            "quantity": waste.quantity,
            "reason": waste.reason,
            "estimated_loss": waste.estimated_loss,
            "recorded_at": waste.recorded_at
        })

    return result
# API 3: Waste analytics summary
@router.get("/analytics")
def get_waste_analytics(db: Session = Depends(get_db)):

    waste_records = db.query(WasteRecord).all()

    total_waste_quantity = 0
    total_estimated_loss = 0

    waste_by_reason = {}

    for waste in waste_records:
        total_waste_quantity += waste.quantity
        total_estimated_loss += waste.estimated_loss

        if waste.reason in waste_by_reason:
            waste_by_reason[waste.reason] += waste.quantity
        else:
            waste_by_reason[waste.reason] = waste.quantity

    return {
        "total_waste_quantity": total_waste_quantity,
        "total_estimated_loss": round(total_estimated_loss, 2),
        "waste_by_reason": waste_by_reason
    }