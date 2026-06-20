import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiGet, apiPost, apiPut, apiDelete } from "@/lib/api-client";

// ━━━━━ Async Thunks ━━━━━

export const fetchCart = createAsyncThunk(
  "cart/fetchCart",
  async (_, { rejectWithValue }) => {
    try {
      const data = await apiGet("/cart");
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to fetch cart.");
    }
  }
);

export const addToCartAsync = createAsyncThunk(
  "cart/addItem",
  async ({ productId, variantId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const data = await apiPost("/cart/items", { product_id: productId, variant_id: variantId, quantity });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to add item.");
    }
  }
);

export const updateCartItemAsync = createAsyncThunk(
  "cart/updateItem",
  async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
      const data = await apiPut(`/cart/items/${itemId}`, { quantity });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to update item.");
    }
  }
);

export const removeCartItemAsync = createAsyncThunk(
  "cart/removeItem",
  async (itemId, { rejectWithValue }) => {
    try {
      await apiDelete(`/cart/items/${itemId}`);
      return itemId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to remove item.");
    }
  }
);

export const applyCouponAsync = createAsyncThunk(
  "cart/applyCoupon",
  async (code, { rejectWithValue }) => {
    try {
      const data = await apiPost("/cart/coupon", { code });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Invalid coupon code.");
    }
  }
);

// ━━━━━ Local Cart Helpers (Guest) ━━━━━
const GUEST_CART_KEY = "aura_shopping_bag";

function loadGuestCart() {
  if (typeof window === "undefined") return [];
  try {
    const saved = localStorage.getItem(GUEST_CART_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveGuestCart(items) {
  if (typeof window === "undefined") return;
  localStorage.setItem(GUEST_CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new Event("cart_updated"));
}

// ━━━━━ Slice ━━━━━

const initialState = {
  items: [],
  coupon: null,
  subtotal: 0,
  discount: 0,
  shipping: 0,
  tax: 0,
  total: 0,
  itemCount: 0,
  isLoading: false,
  isSynced: false, // Whether cart is synced with server
  error: null,
};

function recalculateTotals(state) {
  state.itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.subtotal = state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  state.shipping = state.subtotal >= 99 ? 0 : 9.99;
  state.tax = 0; // Calculated server-side per region
  state.total = state.subtotal - state.discount + state.shipping + state.tax;
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    // Guest cart operations (no backend)
    initGuestCart(state) {
      state.items = loadGuestCart();
      state.isSynced = false;
      recalculateTotals(state);
    },

    addToCartLocal(state, action) {
      const { product, color, size, quantity = 1 } = action.payload;
      const existingIndex = state.items.findIndex(
        (item) =>
          item.id === product.id &&
          item.color?.name === color?.name &&
          item.size === size
      );

      if (existingIndex > -1) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({
          id: product.id,
          name: product.name,
          price: product.price,
          tagline: product.tagline,
          category: product.category,
          image: product.image,
          color: color || null,
          size: size || null,
          quantity,
        });
      }

      recalculateTotals(state);
      saveGuestCart(state.items);
    },

    removeFromCartLocal(state, action) {
      const { productId, colorName, size } = action.payload;
      state.items = state.items.filter(
        (item) =>
          !(
            item.id === productId &&
            item.color?.name === colorName &&
            item.size === size
          )
      );
      recalculateTotals(state);
      saveGuestCart(state.items);
    },

    updateQuantityLocal(state, action) {
      const { productId, colorName, size, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter(
          (item) =>
            !(
              item.id === productId &&
              item.color?.name === colorName &&
              item.size === size
            )
        );
      } else {
        const item = state.items.find(
          (item) =>
            item.id === productId &&
            item.color?.name === colorName &&
            item.size === size
        );
        if (item) item.quantity = quantity;
      }
      recalculateTotals(state);
      saveGuestCart(state.items);
    },

    clearCartLocal(state) {
      state.items = [];
      state.coupon = null;
      state.discount = 0;
      recalculateTotals(state);
      saveGuestCart([]);
    },

    setCartError(state, action) {
      state.error = action.payload;
    },

    clearCartError(state) {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    // Fetch cart from server
    builder
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items || [];
        state.coupon = action.payload.coupon || null;
        state.discount = action.payload.discount || 0;
        state.isSynced = true;
        recalculateTotals(state);
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Add item
    builder
      .addCase(addToCartAsync.fulfilled, (state, action) => {
        state.items = action.payload.items || [];
        recalculateTotals(state);
      });

    // Update item
    builder
      .addCase(updateCartItemAsync.fulfilled, (state, action) => {
        state.items = action.payload.items || [];
        recalculateTotals(state);
      });

    // Remove item
    builder
      .addCase(removeCartItemAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
        recalculateTotals(state);
      });

    // Apply coupon
    builder
      .addCase(applyCouponAsync.fulfilled, (state, action) => {
        state.coupon = action.payload.coupon;
        state.discount = action.payload.discount || 0;
        recalculateTotals(state);
      })
      .addCase(applyCouponAsync.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const {
  initGuestCart,
  addToCartLocal,
  removeFromCartLocal,
  updateQuantityLocal,
  clearCartLocal,
  setCartError,
  clearCartError,
} = cartSlice.actions;

export default cartSlice.reducer;

// ━━━━━ Selectors ━━━━━
export const selectCartItems = (state) => state.cart.items;
export const selectCartCount = (state) => state.cart.itemCount;
export const selectCartSubtotal = (state) => state.cart.subtotal;
export const selectCartTotal = (state) => state.cart.total;
export const selectCartShipping = (state) => state.cart.shipping;
export const selectCartCoupon = (state) => state.cart.coupon;
export const selectCartDiscount = (state) => state.cart.discount;
export const selectCartLoading = (state) => state.cart.isLoading;
