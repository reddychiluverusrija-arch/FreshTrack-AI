from app.database import engine, Base
from app import models
from fastapi import FastAPI
from app.routes.product import router as product_router
from app.routes.sensor import router as sensor_router
from app.routes.alert import router as alert_router
from app.routes.inventory import router as inventory_router
from app.routes.waste import router as waste_router
from app.routes.qr import router as qr_router
from app.routes.dashboard import router as dashboard_router
app = FastAPI(
    title="FreshTrack AI",
    description="Smart Food Packaging and Shelf-Life Analytics System",
    version="1.0.0"
)
Base.metadata.create_all(bind=engine)

app.include_router(product_router)
app.include_router(sensor_router)
app.include_router(alert_router)
app.include_router(inventory_router)
app.include_router(waste_router)
app.include_router(qr_router)
app.include_router(dashboard_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to FreshTrack AI",
        "status": "Backend is running successfully"
    }

@app.get("/health")
def health():
    return {
        "status": "healthy"
    }