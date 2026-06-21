from datetime import datetime
import uuid
from fastapi import APIRouter, HTTPException, status, Query, Depends
from app.models.order import Order
from app.models.cart import Cart
from app.models.product import Product
from app.models.user import User
from app.schemas.common import CreateOrder, UpdateOrderStatus
from app.services.auth import get_current_user, require_admin
from app.services.email import send_order_confirmation_email

router = APIRouter(prefix="/orders", tags=["Orders"])


def _generate_order_number() -> str:
    """Generate a unique order number like AURA-20250621-XXXX."""
    date_part = datetime.utcnow().strftime("%Y%m%d")
    unique_part = uuid.uuid4().hex[:6].upper()
    return f"AURA-{date_part}-{unique_part}"


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_order(body: CreateOrder, user: User = Depends(get_current_user)):
    """Create a new order from the user's cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart or not cart.items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    # Validate stock for each item
    for item in cart.items:
        product = await Product.find_one(Product.slug == item.get("slug"))
        if product and product.stock < item.get("quantity", 0):
            raise HTTPException(
                status_code=400,
                detail=f"'{item.get('name')}' has insufficient stock. Available: {product.stock}",
            )

    # Calculate totals
    subtotal = cart.subtotal
    shipping_cost = _calculate_shipping(body.shipping_method)
    tax = round(subtotal * 0.08, 2)  # 8% tax placeholder
    discount = cart.coupon_discount
    total = round(subtotal + shipping_cost + tax - discount, 2)

    order = Order(
        order_number=_generate_order_number(),
        user_id=str(user.id),
        user_email=user.email,
        items=cart.items,
        subtotal=subtotal,
        shipping_cost=shipping_cost,
        tax=tax,
        discount=discount,
        total=total,
        coupon_code=cart.coupon_code,
        coupon_discount=cart.coupon_discount,
        shipping_address=body.shipping_address,
        billing_address=body.billing_address,
        shipping_method=body.shipping_method,
        payment_method=body.payment_method,
        status="pending",
        payment_status="pending" if body.payment_method != "cod" else "cod_pending",
    )
    await order.insert()

    # Decrement stock
    for item in cart.items:
        product = await Product.find_one(Product.slug == item.get("slug"))
        if product:
            product.stock = max(0, product.stock - item.get("quantity", 0))
            product.total_sold += item.get("quantity", 0)
            await product.save()

    # Clear cart
    cart.items = []
    cart.coupon_code = None
    cart.coupon_discount = 0
    cart.subtotal = 0
    await cart.save()

    # Send order confirmation email
    await send_order_confirmation_email(user.email, _order_to_dict(order))

    return {"order": _order_to_dict(order), "message": "Order placed successfully."}


@router.get("")
async def list_orders(
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=50),
    status_filter: str = Query(None, alias="status"),
    user: User = Depends(get_current_user),
):
    """List orders for the authenticated user."""
    filters = [Order.user_id == str(user.id)]
    if status_filter:
        filters.append(Order.status == status_filter)

    query = Order.find(*filters)
    total = await query.count()
    orders = (
        await query
        .sort([("created_at", -1)])
        .skip((page - 1) * limit)
        .limit(limit)
        .to_list()
    )

    return {
        "orders": [_order_to_dict(o) for o in orders],
        "pagination": {
            "page": page,
            "limit": limit,
            "total": total,
            "pages": (total + limit - 1) // limit,
        },
    }


@router.get("/{order_id}")
async def get_order(order_id: str, user: User = Depends(get_current_user)):
    """Get a single order by ID."""
    order = await Order.get(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    # Ensure user owns this order (or is admin)
    if order.user_id != str(user.id) and user.role not in ("admin", "super_admin"):
        raise HTTPException(status_code=403, detail="Access denied")

    return {"order": _order_to_dict(order)}


@router.get("/number/{order_number}")
async def get_order_by_number(order_number: str, user: User = Depends(get_current_user)):
    """Get order by order number."""
    order = await Order.find_one(Order.order_number == order_number)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    if order.user_id != str(user.id) and user.role not in ("admin", "super_admin"):
        raise HTTPException(status_code=403, detail="Access denied")

    return {"order": _order_to_dict(order)}


# ━━━━━ Admin Routes ━━━━━

@router.get("/admin/all")
async def admin_list_orders(
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    status_filter: str = Query(None, alias="status"),
    admin: User = Depends(require_admin),
):
    """[Admin] List all orders."""
    filters = []
    if status_filter:
        filters.append(Order.status == status_filter)

    query = Order.find(*filters) if filters else Order.find()
    total = await query.count()
    orders = (
        await query
        .sort([("created_at", -1)])
        .skip((page - 1) * limit)
        .limit(limit)
        .to_list()
    )

    return {
        "orders": [_order_to_dict(o) for o in orders],
        "pagination": {"page": page, "limit": limit, "total": total},
    }


@router.patch("/{order_id}/status")
async def update_order_status(
    order_id: str, body: UpdateOrderStatus, admin: User = Depends(require_admin)
):
    """[Admin] Update order status."""
    order = await Order.get(order_id)
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    order.status = body.status
    if body.tracking_number:
        order.tracking_number = body.tracking_number
    if body.tracking_url:
        order.tracking_url = body.tracking_url
    if body.admin_notes:
        order.admin_notes = body.admin_notes

    now = datetime.utcnow()
    if body.status == "shipped":
        order.shipped_at = now
    elif body.status == "delivered":
        order.delivered_at = now
    elif body.status == "cancelled":
        order.cancelled_at = now

    order.updated_at = now
    await order.save()

    return {"order": _order_to_dict(order), "message": f"Order status updated to '{body.status}'."}


# ━━━━━ Helpers ━━━━━

def _calculate_shipping(method: str) -> float:
    shipping_rates = {
        "standard": 0,       # Free
        "express": 9.99,
        "overnight": 19.99,
    }
    return shipping_rates.get(method, 0)


def _order_to_dict(order: Order) -> dict:
    return {
        "id": str(order.id),
        "order_number": order.order_number,
        "items": order.items,
        "subtotal": order.subtotal,
        "shipping_cost": order.shipping_cost,
        "tax": order.tax,
        "discount": order.discount,
        "total": order.total,
        "coupon_code": order.coupon_code,
        "status": order.status,
        "payment_method": order.payment_method,
        "payment_status": order.payment_status,
        "shipping_address": order.shipping_address,
        "shipping_method": order.shipping_method,
        "tracking_number": order.tracking_number,
        "tracking_url": order.tracking_url,
        "estimated_delivery": order.estimated_delivery.isoformat() if order.estimated_delivery else None,
        "shipped_at": order.shipped_at.isoformat() if order.shipped_at else None,
        "delivered_at": order.delivered_at.isoformat() if order.delivered_at else None,
        "created_at": order.created_at.isoformat() if order.created_at else None,
    }
