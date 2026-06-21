from datetime import datetime
from typing import Optional, List
from beanie import Document, Indexed
from pydantic import Field


class Category(Document):
    """Product category."""

    name: str
    slug: Indexed(str, unique=True)
    description: str = ""
    image: Optional[str] = None
    icon: Optional[str] = None  # Lucide icon name
    parent_slug: Optional[str] = None
    is_active: bool = True
    sort_order: int = 0
    product_count: int = 0
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "categories"
        indexes = [
            "slug",
            "parent_slug",
            "is_active",
            "sort_order",
        ]
