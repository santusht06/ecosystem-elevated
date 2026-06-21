from datetime import datetime
from fastapi import APIRouter, HTTPException, Depends
from app.models.cart import Cart
from app.models.product import Product
from app.models.coupon import Coupon
from app.models.user import User
from app.schemas.common import CartItemAdd, CartItemUpdate, CartItemRemove, ApplyCoupon
from app.services.auth import get_current_user, get_current_user_optional

router = APIRouter(prefix="/cart", tags=["Cart"])


@router.get("")
async def get_cart(user: User = Depends(get_current_user)):
    """Get the current user's cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart:
        cart = Cart(user_id=str(user.id), items=[], subtotal=0)
        await cart.insert()
    return {"cart": _cart_to_dict(cart)}


@router.post("/items")
async def add_to_cart(body: CartItemAdd, user: User = Depends(get_current_user)):
    """Add an item to the cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart:
        cart = Cart(user_id=str(user.id), items=[])
        await cart.insert()

    # Check if item already exists (same product + color + size)
    existing_idx = None
    for i, item in enumerate(cart.items):
        if (
            item.get("product_id") == body.product_id
            and item.get("color") == body.color
            and item.get("size") == body.size
        ):
            existing_idx = i
            break

    if existing_idx is not None:
        cart.items[existing_idx]["quantity"] += body.quantity
    else:
        cart.items.append({
            "product_id": body.product_id,
            "name": body.name,
            "slug": body.slug,
            "image": body.image,
            "color": body.color,
            "size": body.size,
            "quantity": body.quantity,
            "price": body.price,
        })

    cart.recalculate()
    await cart.save()

    return {"cart": _cart_to_dict(cart), "message": "Item added to cart."}


@router.patch("/items")
async def update_cart_item(body: CartItemUpdate, user: User = Depends(get_current_user)):
    """Update quantity of a cart item."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart:
        raise HTTPException(status_code=404, detail="Cart not found")

    found = False
    for item in cart.items:
        if item.get("product_id") == body.product_id:
            if body.quantity <= 0:
                cart.items.remove(item)
            else:
                item["quantity"] = body.quantity
            found = True
            break

    if not found:
        raise HTTPException(status_code=404, detail="Item not found in cart")

    cart.recalculate()
    await cart.save()

    return {"cart": _cart_to_dict(cart), "message": "Cart updated."}


@router.delete("/items")
async def remove_from_cart(body: CartItemRemove, user: User = Depends(get_current_user)):
    """Remove an item from the cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart:
        raise HTTPException(status_code=404, detail="Cart not found")

    cart.items = [
        item for item in cart.items
        if not (
            item.get("product_id") == body.product_id
            and item.get("color") == body.color
            and item.get("size") == body.size
        )
    ]

    cart.recalculate()
    await cart.save()

    return {"cart": _cart_to_dict(cart), "message": "Item removed."}


@router.delete("")
async def clear_cart(user: User = Depends(get_current_user)):
    """Clear all items from cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if cart:
        cart.items = []
        cart.coupon_code = None
        cart.coupon_discount = 0
        cart.recalculate()
        await cart.save()

    return {"cart": _cart_to_dict(cart) if cart else None, "message": "Cart cleared."}


@router.post("/coupon")
async def apply_coupon(body: ApplyCoupon, user: User = Depends(get_current_user)):
    """Apply a coupon code to the cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if not cart or not cart.items:
        raise HTTPException(status_code=400, detail="Cart is empty")

    coupon = await Coupon.find_one(Coupon.code == body.coupon_code.upper())
    if not coupon:
        raise HTTPException(status_code=404, detail="Invalid coupon code")

    is_valid, error = coupon.is_valid(cart.subtotal)
    if not is_valid:
        raise HTTPException(status_code=400, detail=error)

    discount = coupon.calculate_discount(cart.subtotal)
    cart.coupon_code = coupon.code
    cart.coupon_discount = discount
    cart.updated_at = datetime.utcnow()
    await cart.save()

    return {"cart": _cart_to_dict(cart), "discount": discount, "message": f"Coupon applied: -${discount:.2f}"}


@router.delete("/coupon")
async def remove_coupon(user: User = Depends(get_current_user)):
    """Remove coupon from cart."""
    cart = await Cart.find_one(Cart.user_id == str(user.id))
    if cart:
        cart.coupon_code = None
        cart.coupon_discount = 0
        cart.updated_at = datetime.utcnow()
        await cart.save()

    return {"cart": _cart_to_dict(cart) if cart else None, "message": "Coupon removed."}


def _cart_to_dict(cart: Cart) -> dict:
    return {
        "id": str(cart.id),
        "items": cart.items,
        "item_count": sum(item.get("quantity", 0) for item in cart.items),
        "subtotal": cart.subtotal,
        "coupon_code": cart.coupon_code,
        "coupon_discount": cart.coupon_discount,
        "total": max(0, cart.subtotal - cart.coupon_discount),
    }
