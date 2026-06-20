import axios from "axios";
import { API_BASE_URL, AUTH } from "./constants";

/**
 * AURA API Client
 * Axios instance configured for the FastAPI backend.
 * Handles authentication tokens and error interceptors.
 */
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Send cookies with requests
});

// ━━━━━ Request Interceptor ━━━━━
apiClient.interceptors.request.use(
  (config) => {
    // Access token is sent via HTTP-only cookie automatically.
    // For SSR or when cookies aren't available, check localStorage fallback.
    if (typeof window !== "undefined") {
      const token = localStorage.getItem(AUTH.ACCESS_TOKEN_KEY);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ━━━━━ Response Interceptor ━━━━━
let isRefreshing = false;
let failedQueue = [];

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If 401 and not already retrying, attempt token refresh
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return apiClient(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const { data } = await axios.post(
          `${API_BASE_URL}/auth/refresh`,
          {},
          { withCredentials: true }
        );

        const newToken = data.access_token;
        if (typeof window !== "undefined") {
          localStorage.setItem(AUTH.ACCESS_TOKEN_KEY, newToken);
        }

        originalRequest.headers.Authorization = `Bearer ${newToken}`;
        processQueue(null, newToken);

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        // Clear auth state on refresh failure
        if (typeof window !== "undefined") {
          localStorage.removeItem(AUTH.ACCESS_TOKEN_KEY);
          // Dispatch a custom event for the auth store to handle
          window.dispatchEvent(new CustomEvent("auth:logout"));
        }

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;

// ━━━━━ Typed API Helpers ━━━━━

/**
 * @param {string} url
 * @param {object} params - Query parameters
 */
export const apiGet = (url, params = {}) =>
  apiClient.get(url, { params }).then((res) => res.data);

/**
 * @param {string} url
 * @param {object} data - Request body
 */
export const apiPost = (url, data = {}) =>
  apiClient.post(url, data).then((res) => res.data);

/**
 * @param {string} url
 * @param {object} data - Request body
 */
export const apiPut = (url, data = {}) =>
  apiClient.put(url, data).then((res) => res.data);

/**
 * @param {string} url
 * @param {object} data - Request body
 */
export const apiPatch = (url, data = {}) =>
  apiClient.patch(url, data).then((res) => res.data);

/**
 * @param {string} url
 */
export const apiDelete = (url) =>
  apiClient.delete(url).then((res) => res.data);
