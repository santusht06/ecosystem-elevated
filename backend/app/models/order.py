from datetime import datetime
from typing import Optional, List
from beanie import Document, Indexed
from pydantic import Field


class OrderItem(Field):
    """Embedded order item — snapshot of product at time of purchase."""
    pass


class Order(Document):
    """Order document."""

    order_number: Indexed(str, unique=True)
    user_id: str
    user_email: str
    items: List[dict] = Field(default_factory=list)
    # items: [{ product_id, name, slug, image, color, size, quantity, price, total }]

    subtotal: float = 0
    shipping_cost: float = 0
    tax: float = 0
    discount: float = 0
    total: float = 0

    coupon_code: Optional[str] = None
    coupon_discount: float = 0

    status: str = Field(default="pending")
    # pending | confirmed | processing | shipped | delivered | cancelled | refunded

    payment_method: str = ""  # stripe | razorpay | cod
    payment_status: str = Field(default="pending")  # pending | paid | failed | refunded
    payment_id: Optional[str] = None  # Stripe/Razorpay payment ID
    payment_details: dict = Field(default_factory=dict)

    shipping_address: dict = Field(default_factory=dict)
    # { name, phone, line1, line2, city, state, zip, country }

    billing_address: Optional[dict] = None
    shipping_method: str = "standard"  # standard | express | overnight
    tracking_number: Optional[str] = None
    tracking_url: Optional[str] = None

    notes: Optional[str] = None
    admin_notes: Optional[str] = None

    estimated_delivery: Optional[datetime] = None
    shipped_at: Optional[datetime] = None
    delivered_at: Optional[datetime] = None
    cancelled_at: Optional[datetime] = None

    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "orders"
        indexes = [
            "order_number",
            "user_id",
            "status",
            "payment_status",
            "created_at",
        ]
