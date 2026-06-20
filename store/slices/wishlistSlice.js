import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiGet, apiPost, apiDelete } from "@/lib/api-client";

// ━━━━━ Async Thunks ━━━━━

export const fetchWishlist = createAsyncThunk(
  "wishlist/fetch",
  async (_, { rejectWithValue }) => {
    try {
      const data = await apiGet("/wishlist");
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to fetch wishlist.");
    }
  }
);

export const addToWishlistAsync = createAsyncThunk(
  "wishlist/add",
  async (productId, { rejectWithValue }) => {
    try {
      const data = await apiPost("/wishlist", { product_id: productId });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to add to wishlist.");
    }
  }
);

export const removeFromWishlistAsync = createAsyncThunk(
  "wishlist/remove",
  async (productId, { rejectWithValue }) => {
    try {
      await apiDelete(`/wishlist/${productId}`);
      return productId;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Failed to remove from wishlist.");
    }
  }
);

// ━━━━━ Local Wishlist (Guest) ━━━━━
const WISHLIST_KEY = "aura_wishlist";

function loadGuestWishlist() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveGuestWishlist(items) {
  if (typeof window === "undefined") return;
  localStorage.setItem(WISHLIST_KEY, JSON.stringify(items));
}

// ━━━━━ Slice ━━━━━

const initialState = {
  items: [],
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    initGuestWishlist(state) {
      state.items = loadGuestWishlist();
    },
    toggleWishlistLocal(state, action) {
      const productId = action.payload;
      const exists = state.items.includes(productId);
      if (exists) {
        state.items = state.items.filter((id) => id !== productId);
      } else {
        state.items.push(productId);
      }
      saveGuestWishlist(state.items);
    },
    clearWishlistLocal(state) {
      state.items = [];
      saveGuestWishlist([]);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchWishlist.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = (action.payload.products || []).map((p) => p.id || p._id);
      })
      .addCase(fetchWishlist.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    builder
      .addCase(addToWishlistAsync.fulfilled, (state, action) => {
        const id = action.payload.product_id || action.meta.arg;
        if (!state.items.includes(id)) {
          state.items.push(id);
        }
      });

    builder
      .addCase(removeFromWishlistAsync.fulfilled, (state, action) => {
        state.items = state.items.filter((id) => id !== action.payload);
      });
  },
});

export const { initGuestWishlist, toggleWishlistLocal, clearWishlistLocal } = wishlistSlice.actions;
export default wishlistSlice.reducer;

// ━━━━━ Selectors ━━━━━
export const selectWishlistItems = (state) => state.wishlist.items;
export const selectIsInWishlist = (productId) => (state) =>
  state.wishlist.items.includes(productId);
export const selectWishlistCount = (state) => state.wishlist.items.length;
export const selectWishlistLoading = (state) => state.wishlist.isLoading;
