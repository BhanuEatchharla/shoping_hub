import Link from "next/link";

import {
  PackageOpen,
  ArrowRight,
} from "lucide-react";

interface EmptyOrdersProps {
  isFiltered?: boolean;

  onReset?: () => void;
}

export default function EmptyOrders({
  isFiltered = false,
  onReset,
}: EmptyOrdersProps) {
  return (
    <div
      className="
        animate-fade-up
        flex min-h-[450px]
        flex-col
        items-center
        justify-center
        rounded-2xl
        border border-neutral-300
        px-6 py-12
        text-center
      "
    >
      {/* Empty Orders Icon */}

      <div
        className="
          mb-7
          flex h-28 w-28
          items-center
          justify-center
          rounded-full
          bg-secondary/60
        "
      >
        <PackageOpen
          size={56}
          strokeWidth={1.4}
          className="text-primary"
        />
      </div>

      {/* Heading */}

      <h2 className="font-heading text-3xl font-bold text-foreground md:text-4xl">
        {isFiltered
          ? "No matching orders"
          : "No orders yet"}
      </h2>

      {/* Description */}

      <p className="mt-4 max-w-md text-base leading-relaxed text-text-secondary">
        {isFiltered
          ? "There are no orders matching the selected status."
          : "Your order history will appear here once you place your first order."}
      </p>

      {/* Action */}

      {isFiltered ? (
        <button
          type="button"
          onClick={onReset}
          className="
            mt-7
            rounded-xl
            bg-primary
            px-8 py-4
            font-semibold
            text-white
            transition-all
            duration-300
            hover:bg-primary-hover
          "
        >
          View all orders
        </button>
      ) : (
        <Link
          href="/products"
          className="
            mt-7
            inline-flex
            items-center
            gap-3
            rounded-xl
            bg-primary
            px-8 py-4
            font-semibold
            text-white
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-primary-hover
          "
        >
          Start shopping

          <ArrowRight size={22} />
        </Link>
      )}
    </div>
  );
}