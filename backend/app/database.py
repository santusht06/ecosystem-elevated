from motor.motor_asyncio import AsyncIOMotorClient
from beanie import init_beanie
from app.config import settings


class Database:
    client: AsyncIOMotorClient = None


db = Database()


async def connect_to_database():
    """Initialize MongoDB connection and Beanie ODM."""
    from app.models.user import User
    from app.models.product import Product
    from app.models.category import Category
    from app.models.order import Order
    from app.models.cart import Cart
    from app.models.wishlist import WishlistItem
    from app.models.review import Review
    from app.models.coupon import Coupon
    from app.models.address import Address
    from app.models.newsletter import NewsletterSubscriber
    from app.models.otp import OTPRecord
    from app.models.session import Session
    from app.models.audit_log import AuditLog

    db.client = AsyncIOMotorClient(settings.MONGODB_URI)

    await init_beanie(
        database=db.client[settings.DATABASE_NAME],
        document_models=[
            User,
            Product,
            Category,
            Order,
            Cart,
            WishlistItem,
            Review,
            Coupon,
            Address,
            NewsletterSubscriber,
            OTPRecord,
            Session,
            AuditLog,
        ],
    )
    print(f"✅ Connected to MongoDB: {settings.DATABASE_NAME}")


async def close_database_connection():
    """Close MongoDB connection."""
    if db.client:
        db.client.close()
        print("❌ MongoDB connection closed")
