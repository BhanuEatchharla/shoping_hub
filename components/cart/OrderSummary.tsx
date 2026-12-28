import Image from "next/image";
import Link from "next/link";

import type { CartItem } from "@/store/slices/cartSlice";

import { formatPrice } from "@/lib/products";

import {
  getCartSubtotal,
  getShippingCharge,
  getCartTotal,
  getItemTotal,
} from "@/lib/cartUtils";

import Button from "@/components/common/Button";

interface OrderSummaryProps {
  items: CartItem[];

  variant?: "cart" | "checkout";

  loading?: boolean;

  formId?: string;
}

export default function OrderSummary({
  items,
  variant = "cart",
  loading = false,
  formId,
}: OrderSummaryProps) {
  const subtotal = getCartSubtotal(items);

  const shipping = getShippingCharge();

  const total = getCartTotal(items);

  return (
    <section
      className="
        w-full
        rounded-2xl
        border border-neutral-400
        bg-transparent
        p-6
        md:p-8
        xl:p-9
      "
    >
      {/* Order Summary Heading */}

      <h2
        className="
          font-heading
          text-3xl
          font-bold
          tracking-tight
          text-foreground
          md:text-4xl
          xl:text-5xl
        "
      >
        Order summary
      </h2>

      {/* Checkout Product Preview */}

      {variant === "checkout" && (
        <div className="mt-7 space-y-5 border-b border-neutral-300 pb-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4"
            >
              <div className="relative aspect-square w-20 shrink-0 overflow-hidden rounded-xl bg-[#eee4d6] sm:w-28">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-xl font-bold text-foreground md:text-2xl">
                  {item.name}
                </h3>

                <p className="mt-1 text-lg font-semibold">
                  {formatPrice(
                    getItemTotal(item)
                  )}
                </p>

                <p className="mt-1 text-sm text-text-secondary md:text-base">
                  Qty: {item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subtotal and Shipping */}

      <div
        className={`
          space-y-5
          ${
            variant === "cart"
              ? "mt-10"
              : "mt-6"
          }
        `}
      >
        {/* Subtotal */}

        <div className="flex items-center justify-between gap-4">
          <span className="text-lg text-foreground md:text-xl xl:text-2xl">
            Subtotal
          </span>

          <span className="text-xl font-semibold text-foreground md:text-2xl">
            {formatPrice(subtotal)}
          </span>
        </div>

        {/* Shipping */}

        <div className="flex items-center justify-between gap-4">
          <span className="text-lg text-foreground md:text-xl xl:text-2xl">
            Shipping
          </span>

          <span className="text-xl font-semibold text-primary md:text-2xl">
            {shipping === 0
              ? "Free"
              : formatPrice(shipping)}
          </span>
        </div>
      </div>

      {/* Divider */}

      <div className="my-7 h-px w-full bg-neutral-300" />

      {/* Total */}

      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <h3 className="font-heading text-3xl font-bold text-foreground xl:text-4xl">
          Total
        </h3>

        <span className="font-heading text-3xl font-bold text-foreground xl:text-4xl">
          {formatPrice(total)}
        </span>
      </div>

      {/* Action Button */}

      <div className="mt-10">
        {variant === "cart" ? (
          <Link
            href="/checkout"
            className="
              flex min-h-16
              w-full items-center
              justify-center
              rounded-xl
              bg-primary
              px-5 py-4
              text-center
              text-lg font-semibold
              text-white
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-primary-hover
              active:scale-[0.98]
              md:text-xl
              xl:text-2xl
            "
          >
            Proceed to checkout
          </Link>
        ) : (
          <Button
            type="submit"
            form={formId}
            fullWidth
            loading={loading}
            disabled={items.length === 0}
            className="min-h-16 text-xl!"
          >
            {loading
              ? "Placing order..."
              : "Place order"}
          </Button>
        )}
      </div>
    </section>
  );
}