import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiGet } from "@/lib/api-client";

// ━━━━━ Async Thunks ━━━━━

export const searchProducts = createAsyncThunk(
  "search/searchProducts",
  async ({ query, filters = {} }, { rejectWithValue }) => {
    try {
      const data = await apiGet("/products/search", { q: query, ...filters });
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data?.detail || "Search failed.");
    }
  }
);

export const fetchSearchSuggestions = createAsyncThunk(
  "search/fetchSuggestions",
  async (query, { rejectWithValue }) => {
    try {
      const data = await apiGet("/products/suggestions", { q: query });
      return data;
    } catch (error) {
      return rejectWithValue("Failed to load suggestions.");
    }
  }
);

// ━━━━━ Local History ━━━━━
const SEARCH_HISTORY_KEY = "aura_search_history";
const MAX_HISTORY = 10;

function loadSearchHistory() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(SEARCH_HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveSearchHistory(history) {
  if (typeof window === "undefined") return;
  localStorage.setItem(SEARCH_HISTORY_KEY, JSON.stringify(history.slice(0, MAX_HISTORY)));
}

// ━━━━━ Slice ━━━━━

const initialState = {
  query: "",
  results: [],
  suggestions: [],
  history: [],
  totalResults: 0,
  isLoading: false,
  error: null,
  filters: {
    category: "",
    minPrice: "",
    maxPrice: "",
    sort: "newest",
    compatibility: "",
  },
  popularSearches: [
    "iPhone 15 Pro case",
    "MacBook stand",
    "MagSafe charger",
    "Apple Watch band",
    "AirPods Pro case",
    "Leather accessories",
  ],
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters(state) {
      state.filters = initialState.filters;
    },
    clearResults(state) {
      state.results = [];
      state.totalResults = 0;
    },
    initHistory(state) {
      state.history = loadSearchHistory();
    },
    addToHistory(state, action) {
      const term = action.payload.trim();
      if (!term) return;
      state.history = [term, ...state.history.filter((h) => h !== term)].slice(0, MAX_HISTORY);
      saveSearchHistory(state.history);
    },
    removeFromHistory(state, action) {
      state.history = state.history.filter((h) => h !== action.payload);
      saveSearchHistory(state.history);
    },
    clearHistory(state) {
      state.history = [];
      saveSearchHistory([]);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(searchProducts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(searchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.results = action.payload.products || [];
        state.totalResults = action.payload.total || 0;
      })
      .addCase(searchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    builder
      .addCase(fetchSearchSuggestions.fulfilled, (state, action) => {
        state.suggestions = action.payload.suggestions || [];
      });
  },
});

export const {
  setQuery,
  setFilters,
  resetFilters,
  clearResults,
  initHistory,
  addToHistory,
  removeFromHistory,
  clearHistory,
} = searchSlice.actions;

export default searchSlice.reducer;

// ━━━━━ Selectors ━━━━━
export const selectSearchQuery = (state) => state.search.query;
export const selectSearchResults = (state) => state.search.results;
export const selectSearchSuggestions = (state) => state.search.suggestions;
export const selectSearchHistory = (state) => state.search.history;
export const selectSearchLoading = (state) => state.search.isLoading;
export const selectSearchFilters = (state) => state.search.filters;
export const selectPopularSearches = (state) => state.search.popularSearches;
export const selectTotalResults = (state) => state.search.totalResults;
