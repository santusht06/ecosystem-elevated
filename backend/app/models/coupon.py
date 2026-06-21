from datetime import datetime
from typing import Optional
from beanie import Document, Indexed
from pydantic import Field


class Coupon(Document):
    """Discount coupon."""

    code: Indexed(str, unique=True)
    description: str = ""
    type: str = "percentage"  # percentage | fixed
    value: float = 0  # Percentage (0-100) or fixed amount
    min_order_amount: float = 0
    max_discount: Optional[float] = None  # Cap for percentage discounts
    max_uses: Optional[int] = None
    used_count: int = 0
    per_user_limit: int = 1
    is_active: bool = True
    applicable_categories: list = Field(default_factory=list)  # Empty = all
    applicable_products: list = Field(default_factory=list)  # Empty = all
    starts_at: Optional[datetime] = None
    expires_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "coupons"
        indexes = [
            "code",
            "is_active",
        ]

    def is_valid(self, order_amount: float = 0) -> tuple:
        """Check if coupon is valid. Returns (is_valid, error_message)."""
        now = datetime.utcnow()

        if not self.is_active:
            return False, "This coupon is no longer active."

        if self.starts_at and now < self.starts_at:
            return False, "This coupon is not yet active."

        if self.expires_at and now > self.expires_at:
            return False, "This coupon has expired."

        if self.max_uses and self.used_count >= self.max_uses:
            return False, "This coupon has reached its usage limit."

        if order_amount < self.min_order_amount:
            return False, f"Minimum order amount is ${self.min_order_amount:.2f}."

        return True, ""

    def calculate_discount(self, amount: float) -> float:
        """Calculate discount amount for a given order total."""
        if self.type == "percentage":
            discount = amount * (self.value / 100)
            if self.max_discount:
                discount = min(discount, self.max_discount)
            return round(discount, 2)
        else:
            return min(self.value, amount)
