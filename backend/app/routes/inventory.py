
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product
from app.models.inventory import Inventory

router = APIRouter(
    prefix="/inventory",
    tags=["Inventory"]
)


# API 1: Add or update product stock
@router.post("/{product_id}/stock")
def update_stock(
    product_id: int,
    quantity: int,
    minimum_stock: int = 5,
    db: Session = Depends(get_db)
):

    if quantity < 0 or minimum_stock < 0:
        raise HTTPException(
            status_code=400,
            detail="Stock values cannot be negative"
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

    if inventory:
        inventory.quantity = quantity
        inventory.minimum_stock = minimum_stock
    else:
        inventory = Inventory(
            product_id=product_id,
            quantity=quantity,
            minimum_stock=minimum_stock
        )
        db.add(inventory)

    db.commit()
    db.refresh(inventory)

    return {
        "message": "Inventory updated successfully",
        "product_id": product_id,
        "quantity": inventory.quantity,
        "minimum_stock": inventory.minimum_stock
    }
# API 2: Get all inventory records
@router.get("/")
def get_inventory(db: Session = Depends(get_db)):
    inventory_items = db.query(Inventory).all()

    result = []

    for item in inventory_items:
        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        result.append({
            "product_id": item.product_id,
            "product_name": product.product_name,
            "quantity": item.quantity,
            "minimum_stock": item.minimum_stock
        })

    return result
# API 3: Get products with low stock
@router.get("/low-stock")
def get_low_stock(db: Session = Depends(get_db)):
    inventory_items = db.query(Inventory).filter(
        Inventory.quantity <= Inventory.minimum_stock
    ).all()

    result = []

    for item in inventory_items:
        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        result.append({
            "product_id": item.product_id,
            "product_name": product.product_name,
            "available_quantity": item.quantity,
            "minimum_stock": item.minimum_stock,
            "status": "Low Stock"
        })

    return result
# API 4: FEFO - First Expiry, First Out
@router.get("/fefo")
def get_fefo_products(db: Session = Depends(get_db)):

    inventory_items = db.query(Inventory).filter(
        Inventory.quantity > 0
    ).all()

    result = []

    for item in inventory_items:
        product = db.query(Product).filter(
            Product.id == item.product_id
        ).first()

        if product:
            result.append({
                "product_id": product.id,
                "product_name": product.product_name,
                "batch_id": product.batch_id,
                "expiry_date": product.expiry_date,
                "available_quantity": item.quantity
            })

    result.sort(key=lambda x: x["expiry_date"])

    return {
        "message": "Products arranged according to FEFO",
        "total_products": len(result),
        "fefo_order": result
    }