"use client";

import { ChevronDown } from "lucide-react";

import type {
  OrderStatus,
} from "@/store/slices/orderSlice";

export type OrderFilterValue =
  | "All"
  | OrderStatus;

interface OrderFilterProps {
  value: OrderFilterValue;

  onChange: (value: OrderFilterValue) => void;
}

const filterOptions: {
  label: string;
  value: OrderFilterValue;
}[] = [
  {
    label: "All orders",
    value: "All",
  },

  {
    label: "Confirmed",
    value: "Confirmed",
  },

  {
    label: "Processing",
    value: "Processing",
  },

  {
    label: "Shipped",
    value: "Shipped",
  },

  {
    label: "Delivered",
    value: "Delivered",
  },

  {
    label: "Cancelled",
    value: "Cancelled",
  },
];

export default function OrderFilter({
  value,
  onChange,
}: OrderFilterProps) {
  return (
    <div className="relative w-full sm:w-[220px]">
      <select
        aria-label="Filter orders by status"
        value={value}
        onChange={(event) =>
          onChange(
            event.target.value as OrderFilterValue
          )
        }
        className="
          w-full
          cursor-pointer
          appearance-none
          rounded-xl
          border border-neutral-500
          bg-transparent
          py-3 pr-12 pl-4
          text-base
          text-foreground
          transition-all
          duration-300
          outline-none
          hover:border-primary
          focus:border-primary
          focus:ring-2
          focus:ring-primary/10
          md:text-lg
        "
      >
        {filterOptions.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={23}
        strokeWidth={1.8}
        className="
          pointer-events-none
          absolute top-1/2 right-4
          -translate-y-1/2
          text-foreground
        "
      />
    </div>
  );
}