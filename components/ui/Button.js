"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const variants = {
  primary:
    "bg-brand-accent hover:bg-brand-accent-hover text-white",
  secondary:
    "bg-brand-secondary-bg hover:bg-brand-light-border text-brand-accent border border-brand-border/40",
  outline:
    "bg-transparent hover:bg-brand-secondary-bg text-brand-text border border-brand-border",
  ghost:
    "bg-transparent hover:bg-brand-secondary-bg text-brand-text-muted hover:text-brand-text",
  danger:
    "bg-red-500 hover:bg-red-600 text-white",
  dark:
    "bg-brand-text hover:bg-brand-text-muted text-white",
};

const sizes = {
  xs: "px-3 py-1.5 text-[10px]",
  sm: "px-4 py-2 text-xs",
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-sm",
  xl: "px-10 py-4 text-base",
  icon: "p-2",
};

const Button = forwardRef(
  (
    {
      children,
      variant = "primary",
      size = "md",
      rounded = true,
      fullWidth = false,
      isLoading = false,
      disabled = false,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          // Base styles
          "inline-flex items-center justify-center gap-2 font-medium tracking-wide",
          "cubic-transition cursor-pointer select-none",
          "disabled:opacity-50 disabled:cursor-not-allowed",
          "active:scale-[0.98]",
          // Rounded
          rounded ? "rounded-full" : "rounded-lg",
          // Variants
          variants[variant],
          // Sizes
          sizes[size],
          // Full width
          fullWidth && "w-full",
          className
        )}
        {...props}
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            <span>Loading...</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
