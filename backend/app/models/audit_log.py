from datetime import datetime
from typing import Optional
from beanie import Document
from pydantic import Field


class AuditLog(Document):
    """Audit trail for admin and security-sensitive actions."""

    user_id: Optional[str] = None
    user_email: Optional[str] = None
    action: str  # login | logout | create_product | update_order | delete_user etc.
    resource: str = ""  # product | order | user | coupon etc.
    resource_id: Optional[str] = None
    details: dict = Field(default_factory=dict)
    ip_address: Optional[str] = None
    user_agent: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Settings:
        name = "audit_logs"
        indexes = [
            "user_id",
            "action",
            "resource",
            "created_at",
        ]
