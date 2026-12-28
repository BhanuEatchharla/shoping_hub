"use client";

import Image from "next/image";

import Link from "next/link";

import QuantitySelector from "@/components/common/QuantitySelector";

import type {
  CartItem as CartItemType,
} from "@/store/slices/cartSlice";

import { formatPrice } from "@/lib/products";

import { getItemTotal } from "@/lib/cartUtils";

import { useCart } from "@/hooks/useCart";

interface CartItemProps {
  item: CartItemType;
}

export default function CartItem({
  item,
}: CartItemProps) {
  const {
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    loading,
    error,
  } = useCart();

  const handleIncrease = async () => {
    await increaseQuantity(item.id);
  };

  const handleDecrease = async () => {
    if (item.quantity <= 1) return;

    await decreaseQuantity(item.id);
  };

  const handleRemove = async () => {
    await removeProduct(item.id);
  };

  return (
    <article
      className="
        flex flex-col
        gap-5
        border-b border-neutral-300
        py-7
        first:pt-0
        last:border-b-0
        sm:flex-row
        sm:items-center
        sm:gap-7
        xl:gap-10
      "
    >
      {/* Product Image */}

      <Link
        href={`/products/${item.id}`}
        className="
          group relative
          aspect-[1.35]
          w-full shrink-0
          overflow-hidden
          rounded-2xl
          bg-[#eee4d6]
          sm:w-[40%]
          xl:w-[43%]
        "
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="
            (max-width: 640px) 100vw,
            (max-width: 1024px) 40vw,
            25vw
          "
          className="
            object-cover
            transition-transform
            duration-500
            group-hover:scale-105
          "
        />
      </Link>

      {/* Product Details */}

      <div className="flex min-w-0 flex-1 flex-col">
        <Link href={`/products/${item.id}`}>
          <h2 className="font-heading text-3xl font-bold tracking-tight transition-colors hover:text-primary xl:text-4xl">
            {item.name}
          </h2>
        </Link>

        <p className="mt-3 font-heading text-2xl font-bold xl:text-3xl">
          {formatPrice(item.price)}
        </p>

        {/* Cart Actions */}

        <fieldset
          disabled={loading}
          className={`
            mt-6 flex min-w-0
            flex-wrap items-center
            gap-5
            transition-opacity
            ${loading ? "opacity-50" : ""}
          `}
        >
          <QuantitySelector
            quantity={item.quantity}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
          />

          <button
            type="button"
            onClick={handleRemove}
            disabled={loading}
            className="
              text-base font-medium
              underline underline-offset-4
              transition-colors
              hover:text-red-600
              xl:text-lg
            "
          >
            Remove
          </button>
        </fieldset>

        {/* Product Total */}

        {item.quantity > 1 && (
          <div className="mt-4 flex items-center gap-2">
            <span className="text-sm text-text-secondary">
              Item total
            </span>

            <span className="text-lg font-semibold text-primary">
              {formatPrice(getItemTotal(item))}
            </span>
          </div>
        )}

        {loading && (
          <p className="mt-3 text-sm text-primary">
            Updating cart...
          </p>
        )}

        {error && (
          <p
            role="alert"
            className="mt-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}
      </div>
    </article>
  );
}