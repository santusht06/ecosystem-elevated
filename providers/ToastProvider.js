"use client";

import { Toaster } from "react-hot-toast";

/**
 * ToastProvider
 * Apple-inspired toast notification provider using react-hot-toast.
 */
export default function ToastProvider({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-center"
        gutter={12}
        containerStyle={{ top: 60 }}
        toastOptions={{
          duration: 4000,
          style: {
            background: "#1d1d1f",
            color: "#f5f5f7",
            fontSize: "13px",
            fontWeight: 400,
            letterSpacing: "0.01em",
            borderRadius: "14px",
            padding: "12px 20px",
            maxWidth: "420px",
            boxShadow: "0 8px 30px rgba(0, 0, 0, 0.12)",
            border: "1px solid rgba(255, 255, 255, 0.06)",
          },
          success: {
            iconTheme: {
              primary: "#22c55e",
              secondary: "#1d1d1f",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#1d1d1f",
            },
          },
        }}
      />
    </>
  );
}
