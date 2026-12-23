"use client";

import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  compact?: boolean;
}

export default function SearchBar({
  value,
  onChange,
  placeholder = "Search products",
  compact = false,
}: SearchBarProps) {
  return (
    <div className="relative w-full">
      {/* Search Icon */}

      <Search
        size={compact ? 20 : 24}
        strokeWidth={1.8}
        className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-foreground"
      />

      {/* Search Input */}

      <input
        type="text"
        aria-label="Search products"
        placeholder={placeholder}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        className={`
          w-full rounded-xl
          border border-border
          bg-transparent
          text-base text-foreground
          transition-all duration-300
          placeholder:text-gray-500
          focus:border-primary
          focus:ring-2
          focus:ring-primary/10
          ${
            compact
              ? "py-2.5 pr-10 pl-12"
              : "py-4 pr-12 pl-14"
          }
        `}
      />

      {/* Clear Search */}

      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="
            absolute top-1/2 right-4
            -translate-y-1/2
            text-gray-500
            transition-colors
            hover:text-primary
          "
        >
          <X size={compact ? 18 : 21} />
        </button>
      )}
    </div>
  );
}
