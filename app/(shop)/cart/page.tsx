"use client";

import Link from "next/link";

import CartItem from "@/components/cart/CartItem";

import OrderSummary from "@/components/cart/OrderSummary";

import EmptyCart from "@/components/cart/EmptyCart";

import { useAppSelector } from "@/store/hooks";

export default function CartPage() {
  // Retrieve shopping cart from Redux

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  // Display empty cart

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  return (
    <div
      className="
        animate-fade-up
        mx-auto
        w-full
        max-w-[1600px]
        px-5 py-10
        md:px-10
        md:py-12
      "
    >
      {/* Page Heading */}

      <div className="mb-10">
        <h1
          className="
            font-heading
            text-5xl
            font-bold
            tracking-tight
            text-foreground
            md:text-6xl
            xl:text-7xl
          "
        >
          Your cart
        </h1>
      </div>

      {/* Shopping Cart Layout */}

      <div
        className="
          grid grid-cols-1
          items-start
          gap-10
          lg:grid-cols-[1.35fr_1fr]
          lg:gap-12
          xl:gap-14
        "
      >
        {/* Left Side - Cart Products */}

        <section aria-label="Cart products">
          <div className="flex flex-col">
            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                item={item}
              />
            ))}
          </div>

          {/* Continue Shopping */}

          <div className="mt-8">
            <Link
              href="/products"
              className="
                inline-flex
                items-center
                text-lg
                font-semibold
                text-primary
                underline
                underline-offset-4
                transition-opacity
                duration-300
                hover:opacity-70
                md:text-xl
              "
            >
              Continue shopping
            </Link>
          </div>
        </section>

        {/* Right Side - Order Summary */}

        <aside className="lg:sticky lg:top-8">
          <OrderSummary
            items={cartItems}
            variant="cart"
          />
        </aside>
      </div>
    </div>
  );
}