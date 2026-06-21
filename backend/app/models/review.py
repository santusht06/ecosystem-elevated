from datetime import datetime
from typing import Optional, List
from beanie import Document, Indexed
from pydantic import Field


class Review(Document):
    """Product review."""

    product_id: str
    product_slug: str
    user_id: str
    user_name: str
    user_email: str
    rating: int = Field(ge=1, le=5)
    title: str = ""
    body: str = ""
    images: List[str] = Field(default_factory=list)  # Review image URLs
    is_verified_purchase: bool = False
    status: str = Field(default="pending")  # pending | approved | rejected
    helpful_count: int = 0
    admin_reply: Optional[str] = None
    admin_reply_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "reviews"
        indexes = [
            "product_id",
            "user_id",
            "status",
            "rating",
            [("product_id", 1), ("user_id", 1)],
        ]
