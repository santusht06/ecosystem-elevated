import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  // Mobile nav
  isMobileMenuOpen: false,
  // Search modal
  isSearchOpen: false,
  // Cart drawer
  isCartDrawerOpen: false,
  // Global loading overlay
  isGlobalLoading: false,
  // Toast notifications queue
  toasts: [],
  // Theme (future dark mode)
  theme: "light",
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleMobileMenu(state) {
      state.isMobileMenuOpen = !state.isMobileMenuOpen;
    },
    setMobileMenuOpen(state, action) {
      state.isMobileMenuOpen = action.payload;
    },
    toggleSearch(state) {
      state.isSearchOpen = !state.isSearchOpen;
    },
    setSearchOpen(state, action) {
      state.isSearchOpen = action.payload;
    },
    toggleCartDrawer(state) {
      state.isCartDrawerOpen = !state.isCartDrawerOpen;
    },
    setCartDrawerOpen(state, action) {
      state.isCartDrawerOpen = action.payload;
    },
    setGlobalLoading(state, action) {
      state.isGlobalLoading = action.payload;
    },
    addToast(state, action) {
      state.toasts.push({
        id: Date.now().toString(),
        ...action.payload,
      });
    },
    removeToast(state, action) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    clearToasts(state) {
      state.toasts = [];
    },
    setTheme(state, action) {
      state.theme = action.payload;
    },
  },
});

export const {
  toggleMobileMenu,
  setMobileMenuOpen,
  toggleSearch,
  setSearchOpen,
  toggleCartDrawer,
  setCartDrawerOpen,
  setGlobalLoading,
  addToast,
  removeToast,
  clearToasts,
  setTheme,
} = uiSlice.actions;

export default uiSlice.reducer;

// ━━━━━ Selectors ━━━━━
export const selectIsMobileMenuOpen = (state) => state.ui.isMobileMenuOpen;
export const selectIsSearchOpen = (state) => state.ui.isSearchOpen;
export const selectIsCartDrawerOpen = (state) => state.ui.isCartDrawerOpen;
export const selectIsGlobalLoading = (state) => state.ui.isGlobalLoading;
export const selectToasts = (state) => state.ui.toasts;
export const selectTheme = (state) => state.ui.theme;
