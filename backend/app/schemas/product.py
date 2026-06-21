from pydantic import BaseModel
from typing import Optional, List


class ProductCreate(BaseModel):
    name: str
    slug: str
    category_slug: str
    tagline: str = ""
    description: str = ""
    features: List[str] = []
    specs: List[dict] = []
    colors: List[dict] = []
    sizes: List[str] = []
    gallery: List[str] = []
    image: str = ""
    price: float = 0
    compare_at_price: Optional[float] = None
    material: Optional[str] = None
    compatibility: List[str] = []
    badges: List[str] = []
    is_active: bool = True
    is_featured: bool = False
    stock: int = 0
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
    meta_keywords: List[str] = []
    sort_order: int = 0


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    tagline: Optional[str] = None
    description: Optional[str] = None
    features: Optional[List[str]] = None
    specs: Optional[List[dict]] = None
    colors: Optional[List[dict]] = None
    sizes: Optional[List[str]] = None
    gallery: Optional[List[str]] = None
    image: Optional[str] = None
    price: Optional[float] = None
    compare_at_price: Optional[float] = None
    material: Optional[str] = None
    compatibility: Optional[List[str]] = None
    badges: Optional[List[str]] = None
    is_active: Optional[bool] = None
    is_featured: Optional[bool] = None
    stock: Optional[int] = None
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
    meta_keywords: Optional[List[str]] = None
    sort_order: Optional[int] = None


class ProductQuery(BaseModel):
    """Query parameters for product listing."""
    page: int = 1
    limit: int = 12
    category: Optional[str] = None
    min_price: Optional[float] = None
    max_price: Optional[float] = None
    sort_by: str = "created_at"  # created_at | price | name | avg_rating | total_sold
    sort_order: str = "desc"  # asc | desc
    search: Optional[str] = None
    is_featured: Optional[bool] = None
    in_stock: Optional[bool] = None


class CategoryCreate(BaseModel):
    name: str
    slug: str
    description: str = ""
    image: Optional[str] = None
    icon: Optional[str] = None
    parent_slug: Optional[str] = None
    sort_order: int = 0
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None


class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    image: Optional[str] = None
    icon: Optional[str] = None
    sort_order: Optional[int] = None
    is_active: Optional[bool] = None
    seo_title: Optional[str] = None
    seo_description: Optional[str] = None
