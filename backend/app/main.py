from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
from app.config import settings
from app.database import connect_to_database, close_database_connection
from app.routers import auth, products, cart, orders

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: connect to database
    await connect_to_database()
    yield
    # Shutdown: close connection
    await close_database_connection()

app = FastAPI(
    title=settings.APP_NAME,
    description="Backend API for the Apple Accessory Ecosystem E-commerce Platform",
    version="1.0.0",
    lifespan=lifespan,
)

# CORS Middleware config
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(auth.router, prefix="/api")
app.include_router(products.router, prefix="/api")
app.include_router(products.categories_router, prefix="/api")
app.include_router(cart.router, prefix="/api")
app.include_router(orders.router, prefix="/api")

@app.get("/")
async def root():
    return {
        "app": settings.APP_NAME,
        "env": settings.APP_ENV,
        "status": "healthy",
        "version": "1.0.0",
    }
