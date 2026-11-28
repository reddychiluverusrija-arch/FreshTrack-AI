# FreshTrack AI
### Smart Food Packaging and Shelf-Life Analytics System

FreshTrack AI is a smart food monitoring and shelf-life analytics system designed to improve food freshness tracking, inventory management and food waste reduction.

The system provides digital product traceability through QR codes, monitors storage conditions using simulated IoT sensor readings, estimates remaining shelf life and generates alerts for products that require attention.

## Key Features

- Product registration and batch tracking
- Shelf-life calculation and freshness scoring
- Temperature and humidity monitoring
- Storage condition risk analysis
- Expiry and storage alerts
- Inventory and low-stock management
- FEFO (First Expiry, First Out) management
- Food waste tracking and analytics
- QR-based product traceability
- Dashboard analytics

## Technology Stack

**Backend**
- Python
- FastAPI
- SQLAlchemy
- SQLite
- Pydantic
- Pandas and NumPy
- QR Code generation

**Frontend**
- React
- Vite
- Tailwind CSS
- Recharts
- Axios

## Project Structure

```text
FreshTrack-AI/
├── backend/
│   ├── app/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── database.py
│   │   └── main.py
│   └── requirements.txt
├── frontend/
└── README.md
```

## Run the Backend

1. Navigate to the backend directory.

```bash
cd backend
```

2. Create and activate a virtual environment if needed.

3. Install dependencies.

```bash
pip install -r requirements.txt
```

4. Start the FastAPI server.

```bash
python -m uvicorn app.main:app --reload
```

5. Open the API documentation.

```text
http://127.0.0.1:8000/docs
```

## Project Status

Backend core features implemented and tested. Frontend development and integration are in progress.

**Note:** IoT readings are currently simulated through API requests. Shelf-life and storage-risk calculations are prototype heuristics and are not scientifically validated food-safety predictions.

## Project Goal

To improve food supply-chain transparency, reduce avoidable food waste and support better food storage and inventory decisions.