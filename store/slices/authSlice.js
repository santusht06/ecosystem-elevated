import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { apiPost, apiGet } from "@/lib/api-client";
import { AUTH } from "@/lib/constants";

// ━━━━━ Async Thunks ━━━━━

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const data = await apiPost("/auth/login", { email, password });
      if (typeof window !== "undefined" && data.access_token) {
        localStorage.setItem(AUTH.ACCESS_TOKEN_KEY, data.access_token);
      }
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Login failed. Please try again."
      );
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ name, email, password }, { rejectWithValue }) => {
    try {
      const data = await apiPost("/auth/register", { name, email, password });
      if (typeof window !== "undefined" && data.access_token) {
        localStorage.setItem(AUTH.ACCESS_TOKEN_KEY, data.access_token);
      }
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Registration failed. Please try again."
      );
    }
  }
);

export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const data = await apiGet("/auth/me");
      return data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.detail || "Failed to fetch user."
      );
    }
  }
);

export const logoutUser = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      await apiPost("/auth/logout");
      if (typeof window !== "undefined") {
        localStorage.removeItem(AUTH.ACCESS_TOKEN_KEY);
      }
      return null;
    } catch (error) {
      // Still clear local state even if API call fails
      if (typeof window !== "undefined") {
        localStorage.removeItem(AUTH.ACCESS_TOKEN_KEY);
      }
      return null;
    }
  }
);

// ━━━━━ Slice ━━━━━

const initialState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  isInitialized: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearError(state) {
      state.error = null;
    },
    setUser(state, action) {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
    resetAuth() {
      return { ...initialState, isInitialized: true };
    },
  },
  extraReducers: (builder) => {
    // Login
    builder
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Register
    builder
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload.user;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });

    // Fetch current user
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.isInitialized = true;
      })
      .addCase(fetchCurrentUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.isInitialized = true;
      });

    // Logout
    builder
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      });
  },
});

export const { clearError, setUser, resetAuth } = authSlice.actions;
export default authSlice.reducer;

// ━━━━━ Selectors ━━━━━
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectIsAdmin = (state) =>
  state.auth.user?.role === "admin" || state.auth.user?.role === "super_admin";
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectIsInitialized = (state) => state.auth.isInitialized;
