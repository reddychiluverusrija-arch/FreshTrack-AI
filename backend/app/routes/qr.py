from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from io import BytesIO
import qrcode


from app.database import get_db
from app.models.product import Product

router = APIRouter(
    prefix="/qr",
    tags=["QR Code"]
)

# API 1: Generate QR code for a product
@router.get("/{product_id}")
def generate_qr_code(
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

    product_data = {
        "product_id": product.id,
        "product_name": product.product_name,
        "category": product.category,
        "brand": product.brand,
        "batch_id": product.batch_id,
        "manufacturing_date": product.manufacturing_date.isoformat(),
        "expiry_date": product.expiry_date.isoformat()
    }
    qr_data = f"http://192.168.0.14:8000/products/{product_id}/traceability"

    qr = qrcode.make(qr_data)

    buffer = BytesIO()
    qr.save(buffer, format="PNG")
    buffer.seek(0)

    return StreamingResponse(
        buffer,
        media_type="image/png",
        headers={
            "Content-Disposition": f"inline; filename=product_{product_id}_qr.png"
        }
    )