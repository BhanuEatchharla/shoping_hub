"use client";

import {
  InputHTMLAttributes,
  useState,
} from "react";

import { Eye, EyeOff } from "lucide-react";

interface InputProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

export default function Input({
  label,
  error,
  id,
  type = "text",
  className = "",
  ...props
}: InputProps) {
  const [showPassword, setShowPassword] =
    useState(false);

  const isPassword = type === "password";

  return (
    <div className="w-full">
      <label
        htmlFor={id}
        className="mb-3 block text-base font-semibold text-foreground md:text-lg"
      >
        {label}
      </label>

      <div className="relative">
        <input
          {...props}
          id={id}
          type={
            isPassword && showPassword
              ? "text"
              : type
          }
          aria-invalid={Boolean(error)}
          aria-describedby={
            error ? `${id}-error` : undefined
          }
          className={`
            w-full rounded-xl border
            bg-transparent
            px-4 py-4
            text-base text-foreground
            transition-all duration-300
            placeholder:text-gray-400
            focus:border-primary
            focus:ring-2
            focus:ring-primary/10
            ${isPassword ? "pr-14" : ""}
            ${error ? "border-error" : "border-border"}
            ${className}
          `}
        />

        {isPassword && (
          <button
            type="button"
            aria-label={
              showPassword
                ? "Hide password"
                : "Show password"
            }
            onClick={() =>
              setShowPassword((previous) => !previous)
            }
            className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-700 transition-colors hover:text-primary"
          >
            {showPassword ? (
              <EyeOff size={24} />
            ) : (
              <Eye size={24} />
            )}
          </button>
        )}
      </div>

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-2 text-sm text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}