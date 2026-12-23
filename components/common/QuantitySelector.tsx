"use client";

import { Minus, Plus } from "lucide-react";

interface QuantitySelectorProps {
  quantity: number;

  onIncrease: () => void;

  onDecrease: () => void;

  min?: number;

  max?: number;

  className?: string;
}

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max,
  className = "",
}: QuantitySelectorProps) {
  return (
    <div
      role="group"
      aria-label="Product quantity"
      className={`
        inline-flex
        items-center
        overflow-hidden
        rounded-xl
        border border-neutral-600
        bg-transparent
        ${className}
      `}
    >
      {/* Decrease Quantity */}

      <button
        type="button"
        aria-label="Decrease quantity"
        onClick={onDecrease}
        disabled={quantity <= min}
        className="
          flex h-14 w-14
          items-center justify-center
          transition-all duration-200
          hover:bg-secondary/50
          active:scale-95
          disabled:cursor-not-allowed
          disabled:opacity-40
          sm:h-16 sm:w-16
        "
      >
        <Minus
          size={24}
          strokeWidth={1.8}
        />
      </button>

      {/* Current Quantity */}

      <span
        aria-live="polite"
        className="
          flex h-9 min-w-16
          items-center justify-center
          border-x border-neutral-300
          px-4
          text-xl font-semibold
          text-foreground
          sm:min-w-20
          sm:text-2xl
        "
      >
        {quantity}
      </span>

      {/* Increase Quantity */}

      <button
        type="button"
        aria-label="Increase quantity"
        onClick={onIncrease}
        disabled={
          max !== undefined &&
          quantity >= max
        }
        className="
          flex h-14 w-14
          items-center justify-center
          transition-all duration-200
          hover:bg-secondary/50
          active:scale-95
          disabled:cursor-not-allowed
          disabled:opacity-40
          sm:h-16 sm:w-16
        "
      >
        <Plus
          size={24}
          strokeWidth={1.8}
        />
      </button>
    </div>
  );
}