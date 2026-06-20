"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser, resetAuth, selectIsInitialized } from "@/store/slices/authSlice";
import { initGuestCart } from "@/store/slices/cartSlice";
import { initGuestWishlist } from "@/store/slices/wishlistSlice";
import { initHistory } from "@/store/slices/searchSlice";
import { AUTH } from "@/lib/constants";

/**
 * AuthProvider
 * Initializes auth state on app mount.
 * - Checks for existing access token and fetches user profile.
 * - Loads guest cart, wishlist, search history from localStorage.
 * - Listens for logout events from the API client interceptor.
 */
export default function AuthProvider({ children }) {
  const dispatch = useDispatch();
  const isInitialized = useSelector(selectIsInitialized);

  useEffect(() => {
    // Initialize local storage state
    dispatch(initGuestCart());
    dispatch(initGuestWishlist());
    dispatch(initHistory());

    // Check for existing token
    const token = localStorage.getItem(AUTH.ACCESS_TOKEN_KEY);
    if (token) {
      dispatch(fetchCurrentUser());
    } else {
      dispatch(resetAuth());
    }

    // Listen for forced logout from API interceptor
    const handleLogout = () => {
      dispatch(resetAuth());
    };

    window.addEventListener("auth:logout", handleLogout);
    return () => window.removeEventListener("auth:logout", handleLogout);
  }, [dispatch]);

  return <>{children}</>;
}
