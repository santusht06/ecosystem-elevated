from datetime import datetime
from typing import Optional, List
from beanie import Document, Indexed
from pydantic import Field


class ProductVariant(Document):
    """Individual SKU variant of a product."""

    product_id: str
    color: str
    color_hex: str = "#000000"
    material: Optional[str] = None
    size: Optional[str] = None
    sku: Indexed(str, unique=True)
    price: float
    compare_at_price: Optional[float] = None
    stock: int = 0
    low_stock_threshold: int = 5
    weight: Optional[float] = None
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "product_variants"
        indexes = [
            "product_id",
            "sku",
        ]


class Product(Document):
    """Product document — represents a single product listing."""

    name: str
    slug: Indexed(str, unique=True)
    category_slug: str
    tagline: str = ""
    description: str = ""
    features: List[str] = Field(default_factory=list)
    specs: List[dict] = Field(default_factory=list)  # [{ key, value }]
    colors: List[dict] = Field(default_factory=list)  # [{ name, value (hex) }]
    sizes: List[str] = Field(default_factory=list)
    gallery: List[str] = Field(default_factory=list)  # Cloudinary URLs
    image: str = ""  # Primary image URL
    price: float = 0
    compare_at_price: Optional[float] = None
    material: Optional[str] = None
    compatibility: List[str] = Field(default_factory=list)  # ["iPhone 15 Pro", "iPhone 16"]
    badges: List[str] = Field(default_factory=list)  # ["New", "Best Seller", "Limited"]
    is_active: bool = True
    is_featured: bool = False
    stock: int = 0
    total_sold: int = 0
    avg_rating: float = 0
    review_count: int = 0
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
    meta_keywords: List[str] = Field(default_factory=list)
    sort_order: int = 0
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "products"
        indexes = [
            "slug",
            "category_slug",
            "is_active",
            "is_featured",
            "price",
        ]

    class Config:
        json_schema_extra = {
            "example": {
                "name": "MagCase Pro for iPhone",
                "slug": "magcase-pro",
                "category_slug": "iphone",
                "tagline": "Tactical Heritage.",
                "price": 79,
                "stock": 100,
            }
        }
