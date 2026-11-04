from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(
    title="The Pookie Haus API",
    description="Backend API for The Pookie Haus Bakery Ecommerce & Kitchen Operations (Newtown, Kolkata)",
    version="1.0.0",
)

# Enable CORS for Next.js frontend (local + Vercel deployments)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:3001",
        "http://127.0.0.1:3000",
        "http://127.0.0.1:3001",
        "https://thepookiehaus.vercel.app",
    ],
    allow_origin_regex=r"https://.*\.vercel\.app",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {
        "store": "The Pookie Haus",
        "location": "Newtown, Kolkata",
        "tagline": "Little bites. Big happiness.",
        "status": "online",
        "docs_url": "/docs",
    }

@app.get("/health")
def health_check():
    return {"status": "healthy", "service": "pookiehaus-backend"}

class OrderItemSchema(BaseModel):
    product_id: str
    product_name: str
    quantity: int
    unit_price: float
    customization: Optional[dict] = None

class CreateOrderRequest(BaseModel):
    customer_name: str
    customer_phone: str
    customer_email: Optional[str] = None
    fulfillment_type: str  # DELIVERY or PICKUP
    delivery_address: Optional[str] = None
    delivery_slot: Optional[str] = None
    notes: Optional[str] = None
    items: List[OrderItemSchema]
    total_amount: float
    payment_method: str  # RAZORPAY or COD

@app.post("/api/v1/orders")
def create_order(payload: CreateOrderRequest):
    return {
        "success": True,
        "order_id": "PH-LIVE-784920",
        "message": "Order created successfully",
        "order_status": "PREPARING",
        "payload": payload,
    }

@app.get("/api/v1/orders/{order_id}")
def get_order_status(order_id: str):
    return {
        "order_id": order_id,
        "status": "PREPARING",
        "estimated_minutes": 35,
        "bakery_note": "Baking fresh batch in Newtown oven",
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="127.0.0.1", port=8000, reload=True)

