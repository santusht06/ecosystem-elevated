from datetime import datetime
from typing import Optional, List
from beanie import Document, Indexed
from pydantic import Field


class CartItem(dict):
    """Cart item shape: { product_id, name, slug, image, color, size, quantity, price }"""
    pass


class Cart(Document):
    """Shopping cart — one per user or session."""

    user_id: Optional[Indexed(str, unique=True)] = None
    session_id: Optional[str] = None  # For guest carts
    items: List[dict] = Field(default_factory=list)
    # items: [{ product_id, name, slug, image, color, size, quantity, price }]

    coupon_code: Optional[str] = None
    coupon_discount: float = 0

    subtotal: float = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "carts"
        indexes = [
            "user_id",
            "session_id",
        ]

    def recalculate(self):
        """Recalculate cart subtotal from items."""
        self.subtotal = sum(
            item.get("price", 0) * item.get("quantity", 0)
            for item in self.items
        )
        self.updated_at = datetime.utcnow()
