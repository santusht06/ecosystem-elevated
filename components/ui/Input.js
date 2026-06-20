"use client";

import { forwardRef } from "react";
import { cn } from "@/lib/utils";

const Input = forwardRef(
  (
    {
      label,
      error,
      helperText,
      icon: Icon,
      className,
      containerClassName,
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || props.name || `input-${Math.random().toString(36).slice(2)}`;

    return (
      <div className={cn("flex flex-col gap-1.5", containerClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-[10px] uppercase tracking-widest text-brand-text-muted font-semibold"
          >
            {label}
          </label>
        )}

        <div className="relative">
          {Icon && (
            <Icon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-text-muted pointer-events-none" />
          )}

          <input
            ref={ref}
            id={inputId}
            className={cn(
              "apple-input text-xs font-light py-3 w-full",
              Icon ? "pl-10 pr-4" : "px-4",
              error && "border-red-400 focus:border-red-500 focus:shadow-red-500/10",
              className
            )}
            {...props}
          />
        </div>

        {error && (
          <p className="text-[11px] text-red-500 font-light mt-0.5">{error}</p>
        )}

        {helperText && !error && (
          <p className="text-[10px] text-brand-text-muted font-light mt-0.5">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
