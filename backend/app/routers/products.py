from datetime import datetime
from typing import Optional
from fastapi import APIRouter, HTTPException, status, Query, Depends
from app.models.product import Product
from app.models.category import Category
from app.schemas.product import ProductCreate, ProductUpdate, CategoryCreate, CategoryUpdate
from app.services.auth import require_admin
from app.models.user import User

router = APIRouter(prefix="/products", tags=["Products"])


@router.get("")
async def list_products(
    page: int = Query(1, ge=1),
    limit: int = Query(12, ge=1, le=100),
    category: Optional[str] = None,
    min_price: Optional[float] = None,
    max_price: Optional[float] = None,
    sort_by: str = Query("created_at", regex="^(created_at|price|name|avg_rating|total_sold)$"),
    sort_order: str = Query("desc", regex="^(asc|desc)$"),
    search: Optional[str] = None,
    is_featured: Optional[bool] = None,
    in_stock: Optional[bool] = None,
):
    """List products with filtering, sorting, and pagination."""
    # Build query filters
    filters = [Product.is_active == True]

    if category:
        filters.append(Product.category_slug == category)
    if min_price is not None:
        filters.append(Product.price >= min_price)
    if max_price is not None:
        filters.append(Product.price <= max_price)
    if is_featured is not None:
        filters.append(Product.is_featured == is_featured)
    if in_stock:
        filters.append(Product.stock > 0)
    if search:
        # Simple text search on name and description
        filters.append(
            {"$or": [
                {"name": {"$regex": search, "$options": "i"}},
                {"description": {"$regex": search, "$options": "i"}},
                {"tagline": {"$regex": search, "$options": "i"}},
            ]}
        )

    # Sort direction
    sort_dir = 1 if sort_order == "asc" else -1

    # Query
    query = Product.find(*filters)
    total = await query.count()
    
    products = (
        await query
        .sort([(sort_by, sort_dir)])
        .skip((page - 1) * limit)
        .limit(limit)
        .to_list()
    )

    return {
        "products": [_product_to_dict(p) for p in products],
        "pagination": {
            "page": page,
            "limit": limit,
            "total": total,
            "pages": (total + limit - 1) // limit,
            "has_next": page * limit < total,
            "has_prev": page > 1,
        },
    }


@router.get("/featured")
async def featured_products(limit: int = Query(8, ge=1, le=20)):
    """Get featured products for homepage."""
    products = await Product.find(
        Product.is_active == True,
        Product.is_featured == True,
    ).sort([("sort_order", 1)]).limit(limit).to_list()

    return {"products": [_product_to_dict(p) for p in products]}


@router.get("/slug/{slug}")
async def get_product_by_slug(slug: str):
    """Get a single product by slug."""
    product = await Product.find_one(Product.slug == slug, Product.is_active == True)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"product": _product_to_dict(product)}


@router.get("/{product_id}")
async def get_product(product_id: str):
    """Get a single product by ID."""
    product = await Product.get(product_id)
    if not product or not product.is_active:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"product": _product_to_dict(product)}


# ━━━━━ Admin Routes ━━━━━

@router.post("", status_code=status.HTTP_201_CREATED)
async def create_product(body: ProductCreate, admin: User = Depends(require_admin)):
    """[Admin] Create a new product."""
    # Check slug uniqueness
    existing = await Product.find_one(Product.slug == body.slug)
    if existing:
        raise HTTPException(status_code=400, detail="Product with this slug already exists")

    product = Product(**body.model_dump())
    await product.insert()
    return {"product": _product_to_dict(product), "message": "Product created."}


@router.patch("/{product_id}")
async def update_product(product_id: str, body: ProductUpdate, admin: User = Depends(require_admin)):
    """[Admin] Update a product."""
    product = await Product.get(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    update_data = body.model_dump(exclude_none=True)
    for key, value in update_data.items():
        setattr(product, key, value)
    product.updated_at = datetime.utcnow()
    await product.save()

    return {"product": _product_to_dict(product), "message": "Product updated."}


@router.delete("/{product_id}")
async def delete_product(product_id: str, admin: User = Depends(require_admin)):
    """[Admin] Soft-delete a product (set inactive)."""
    product = await Product.get(product_id)
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")

    product.is_active = False
    product.updated_at = datetime.utcnow()
    await product.save()

    return {"message": "Product deleted."}


# ━━━━━ Categories ━━━━━

categories_router = APIRouter(prefix="/categories", tags=["Categories"])


@categories_router.get("")
async def list_categories():
    """List all active categories."""
    categories = await Category.find(
        Category.is_active == True
    ).sort([("sort_order", 1)]).to_list()

    return {"categories": [_category_to_dict(c) for c in categories]}


@categories_router.get("/{slug}")
async def get_category(slug: str):
    """Get a category by slug."""
    category = await Category.find_one(Category.slug == slug)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")
    return {"category": _category_to_dict(category)}


@categories_router.post("", status_code=status.HTTP_201_CREATED)
async def create_category(body: CategoryCreate, admin: User = Depends(require_admin)):
    """[Admin] Create a category."""
    existing = await Category.find_one(Category.slug == body.slug)
    if existing:
        raise HTTPException(status_code=400, detail="Category with this slug already exists")

    category = Category(**body.model_dump())
    await category.insert()
    return {"category": _category_to_dict(category), "message": "Category created."}


@categories_router.patch("/{slug}")
async def update_category(slug: str, body: CategoryUpdate, admin: User = Depends(require_admin)):
    """[Admin] Update a category."""
    category = await Category.find_one(Category.slug == slug)
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    update_data = body.model_dump(exclude_none=True)
    for key, value in update_data.items():
        setattr(category, key, value)
    category.updated_at = datetime.utcnow()
    await category.save()

    return {"category": _category_to_dict(category), "message": "Category updated."}


# ━━━━━ Helpers ━━━━━

def _product_to_dict(product: Product) -> dict:
    return {
        "id": str(product.id),
        "name": product.name,
        "slug": product.slug,
        "category_slug": product.category_slug,
        "tagline": product.tagline,
        "description": product.description,
        "features": product.features,
        "specs": product.specs,
        "colors": product.colors,
        "sizes": product.sizes,
        "gallery": product.gallery,
        "image": product.image,
        "price": product.price,
        "compare_at_price": product.compare_at_price,
        "material": product.material,
        "compatibility": product.compatibility,
        "badges": product.badges,
        "is_featured": product.is_featured,
        "stock": product.stock,
        "avg_rating": product.avg_rating,
        "review_count": product.review_count,
        "seo_title": product.seo_title,
        "seo_description": product.seo_description,
        "created_at": product.created_at.isoformat() if product.created_at else None,
    }


def _category_to_dict(category: Category) -> dict:
    return {
        "id": str(category.id),
        "name": category.name,
        "slug": category.slug,
        "description": category.description,
        "image": category.image,
        "icon": category.icon,
        "parent_slug": category.parent_slug,
        "product_count": category.product_count,
        "sort_order": category.sort_order,
    }
