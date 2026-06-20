/**
 * AURA — Application Constants
 * Centralized configuration values used across the frontend.
 */

// ━━━━━ API ━━━━━
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

// ━━━━━ Brand ━━━━━
export const BRAND = {
  name: "AURA",
  tagline: "Premium Apple Ecosystem Accessories",
  description:
    "Handcrafted accessories designed exclusively to elevate your Apple ecosystem.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  email: "hello@auraaccessories.com",
  social: {
    instagram: "https://instagram.com/auraaccessories",
    twitter: "https://twitter.com/auraaccessories",
    youtube: "https://youtube.com/@auraaccessories",
  },
};

// ━━━━━ Product Categories ━━━━━
export const CATEGORIES = [
  {
    id: "iphone",
    label: "iPhone",
    slug: "iphone",
    description: "Cases, MagSafe chargers, and protective accessories",
  },
  {
    id: "macbook",
    label: "MacBook",
    slug: "macbook",
    description: "Stands, sleeves, and desktop accessories",
  },
  {
    id: "ipad",
    label: "iPad",
    slug: "ipad",
    description: "Folio cases, stands, and stylus accessories",
  },
  {
    id: "apple-watch",
    label: "Apple Watch",
    slug: "apple-watch",
    description: "Premium bands, chargers, and watch stands",
  },
  {
    id: "airpods",
    label: "AirPods",
    slug: "airpods",
    description: "Protective cases and accessories",
  },
  {
    id: "magsafe",
    label: "MagSafe",
    slug: "magsafe",
    description: "Magnetic chargers, wallets, and mounts",
  },
];

// ━━━━━ Order Statuses ━━━━━
export const ORDER_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  PROCESSING: "processing",
  SHIPPED: "shipped",
  DELIVERED: "delivered",
  CANCELLED: "cancelled",
  REFUNDED: "refunded",
};

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: "Pending",
  [ORDER_STATUS.CONFIRMED]: "Confirmed",
  [ORDER_STATUS.PROCESSING]: "Processing",
  [ORDER_STATUS.SHIPPED]: "Shipped",
  [ORDER_STATUS.DELIVERED]: "Delivered",
  [ORDER_STATUS.CANCELLED]: "Cancelled",
  [ORDER_STATUS.REFUNDED]: "Refunded",
};

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUS.PENDING]: "#f59e0b",
  [ORDER_STATUS.CONFIRMED]: "#3b82f6",
  [ORDER_STATUS.PROCESSING]: "#8b5cf6",
  [ORDER_STATUS.SHIPPED]: "#0ea5e9",
  [ORDER_STATUS.DELIVERED]: "#22c55e",
  [ORDER_STATUS.CANCELLED]: "#ef4444",
  [ORDER_STATUS.REFUNDED]: "#6b7280",
};

// ━━━━━ User Roles ━━━━━
export const USER_ROLES = {
  CUSTOMER: "customer",
  ADMIN: "admin",
  SUPER_ADMIN: "super_admin",
};

// ━━━━━ Pagination ━━━━━
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 12,
  ADMIN_LIMIT: 20,
  MAX_LIMIT: 100,
};

// ━━━━━ Auth ━━━━━
export const AUTH = {
  ACCESS_TOKEN_KEY: process.env.NEXT_PUBLIC_AUTH_COOKIE_NAME || "aura_access_token",
  REFRESH_TOKEN_KEY: process.env.NEXT_PUBLIC_REFRESH_COOKIE_NAME || "aura_refresh_token",
  TOKEN_EXPIRY: 15 * 60 * 1000, // 15 minutes
  REFRESH_EXPIRY: 7 * 24 * 60 * 60 * 1000, // 7 days
};

// ━━━━━ Shipping ━━━━━
export const SHIPPING = {
  FREE_THRESHOLD: 99,
  STANDARD_RATE: 9.99,
  EXPRESS_RATE: 19.99,
  METHODS: [
    { id: "standard", label: "Standard Shipping", days: "5-7 business days", price: 9.99 },
    { id: "express", label: "Express Shipping", days: "2-3 business days", price: 19.99 },
    { id: "overnight", label: "Overnight Shipping", days: "1 business day", price: 29.99 },
  ],
};

// ━━━━━ Payment Methods ━━━━━
export const PAYMENT_METHODS = {
  STRIPE: "stripe",
  RAZORPAY: "razorpay",
  COD: "cod",
};

// ━━━━━ Sort Options ━━━━━
export const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "popular", label: "Most Popular" },
  { value: "name_asc", label: "Name: A to Z" },
];

// ━━━━━ Breakpoints (match Tailwind) ━━━━━
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  XXL: 1536,
};

// ━━━━━ Animation ━━━━━
export const ANIMATION = {
  DURATION: {
    FAST: 0.2,
    NORMAL: 0.4,
    SLOW: 0.8,
    VERY_SLOW: 1.2,
  },
  EASE: {
    DEFAULT: [0.25, 1, 0.5, 1],
    SMOOTH: [0.43, 0.13, 0.23, 0.96],
    SPRING: [0.175, 0.885, 0.32, 1.275],
  },
};

// ━━━━━ Tax ━━━━━
export const TAX_RATE = 0.0; // 0% — Override per region from backend
