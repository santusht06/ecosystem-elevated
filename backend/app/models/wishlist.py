from datetime import datetime
from beanie import Document, Indexed
from pydantic import Field


class WishlistItem(Document):
    """Single wishlist entry — one per user+product pair."""

    user_id: str
    product_id: str
    product_slug: str
    product_name: str
    product_image: str = ""
    product_price: float = 0
    added_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "wishlists"
        indexes = [
            "user_id",
            [("user_id", 1), ("product_id", 1)],  # Compound unique
        ]
