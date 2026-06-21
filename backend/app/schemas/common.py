from pydantic import BaseModel
from typing import Optional, List


class CartItemAdd(BaseModel):
    product_id: str
    name: str
    slug: str
    image: str = ""
    color: Optional[str] = None
    size: Optional[str] = None
    quantity: int = 1
    price: float


class CartItemUpdate(BaseModel):
    product_id: str
    quantity: int


class CartItemRemove(BaseModel):
    product_id: str
    color: Optional[str] = None
    size: Optional[str] = None


class ApplyCoupon(BaseModel):
    coupon_code: str


class CreateOrder(BaseModel):
    shipping_address: dict
    billing_address: Optional[dict] = None
    shipping_method: str = "standard"
    payment_method: str = "stripe"  # stripe | razorpay | cod
    notes: Optional[str] = None


class UpdateOrderStatus(BaseModel):
    status: str
    tracking_number: Optional[str] = None
    tracking_url: Optional[str] = None
    admin_notes: Optional[str] = None


class CreateReview(BaseModel):
    product_id: str
    product_slug: str
    rating: int
    title: str = ""
    body: str = ""
    images: List[str] = []


class AddressCreate(BaseModel):
    label: str = "Home"
    name: str
    phone: str
    line1: str
    line2: Optional[str] = None
    city: str
    state: str
    zip_code: str
    country: str = "US"
    is_default: bool = False


class AddressUpdate(BaseModel):
    label: Optional[str] = None
    name: Optional[str] = None
    phone: Optional[str] = None
    line1: Optional[str] = None
    line2: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    country: Optional[str] = None
    is_default: Optional[bool] = None


class NewsletterSubscribe(BaseModel):
    email: str
    name: str = ""
    source: str = "website"


class CouponCreate(BaseModel):
    code: str
    description: str = ""
    type: str = "percentage"
    value: float = 0
    min_order_amount: float = 0
    max_discount: Optional[float] = None
    max_uses: Optional[int] = None
    per_user_limit: int = 1
    applicable_categories: List[str] = []
    applicable_products: List[str] = []
    starts_at: Optional[str] = None
    expires_at: Optional[str] = None
