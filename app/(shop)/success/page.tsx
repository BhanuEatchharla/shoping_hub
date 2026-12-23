"use client";

import { Suspense } from "react";

import Image from "next/image";

import Link from "next/link";

import { useSearchParams } from "next/navigation";

import {
  PackageCheck,
  CircleCheck,
} from "lucide-react";

import { useAppSelector } from "@/store/hooks";

import { formatPrice } from "@/lib/products";

import { formatOrderDate } from "@/lib/orderUtils";

import { getItemTotal } from "@/lib/cartUtils";

function OrderSuccessContent() {
  const searchParams = useSearchParams();

  const orderId = searchParams.get("orderId");

  const orders = useAppSelector(
    (state) => state.orders.orders
  );

  const order = orderId
    ? orders.find(
        (item) => item.id === orderId
      )
    : orders[0];

  // Order not found

  if (!order) {
    return (
      <div className="flex min-h-[65vh] flex-col items-center justify-center px-6 text-center">
        <PackageCheck
          size={75}
          strokeWidth={1.4}
          className="mb-6 text-primary"
        />

        <h1 className="font-heading text-4xl font-bold">
          Order not found
        </h1>

        <p className="mt-4 text-text-secondary">
          No matching order is available.
        </p>

        <Link
          href="/my-orders"
          className="
            mt-7 rounded-xl
            bg-primary px-8 py-4
            font-semibold text-white
            transition-colors
            hover:bg-primary-hover
          "
        >
          View my orders
        </Link>
      </div>
    );
  }

  return (
    <div
      className="
        animate-fade-up
        mx-auto w-full
        max-w-[1100px]
        px-5 py-10
        md:px-10
      "
    >
      {/* Success Illustration */}

      <div className="flex flex-col items-center text-center">
        <div className="relative mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-secondary/60">
          <PackageCheck
            size={65}
            strokeWidth={1.4}
            className="text-primary"
          />

          <CircleCheck
            size={34}
            className="absolute right-0 bottom-0 rounded-full bg-white text-primary"
          />
        </div>

        {/* Confirmation Heading */}

        <h1
          className="
            font-heading
            text-4xl font-bold
            tracking-tight
            md:text-5xl
            xl:text-6xl
          "
        >
          Thank you for your order!
        </h1>

        <p className="mt-4 text-xl font-semibold md:text-2xl">
          Order #{order.id}
        </p>

        <p className="mt-2 text-base text-text-secondary">
          {formatOrderDate(order.createdAt)}
        </p>
      </div>

      {/* Order Details */}

      <section className="mt-8 rounded-2xl border border-neutral-400 p-5 md:p-8">
        <h2 className="mb-6 font-heading text-3xl font-bold md:text-4xl">
          Order details
        </h2>

        {/* Products */}

        <div className="space-y-5">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 md:gap-7"
            >
              <div className="relative aspect-[1.5] w-24 shrink-0 overflow-hidden rounded-xl bg-[#eee4d6] sm:w-36 md:w-44">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="176px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="font-heading text-lg font-bold md:text-2xl xl:text-3xl">
                  {item.name}
                </h3>

                <p className="mt-1 text-sm text-text-secondary md:text-lg">
                  Qty: {item.quantity}
                </p>
              </div>

              <p className="font-heading text-lg font-bold md:text-2xl">
                {formatPrice(getItemTotal(item))}
              </p>
            </div>
          ))}
        </div>

        {/* Shipping */}

        <div className="mt-6 flex items-center justify-between border-y border-neutral-300 py-5">
          <span className="text-lg font-semibold">
            Shipping
          </span>

          <span className="text-xl font-semibold text-primary">
            {order.shipping === 0
              ? "Free"
              : formatPrice(order.shipping)}
          </span>
        </div>

        {/* Total */}

        <div className="mt-5 flex items-center justify-between gap-4">
          <h3 className="font-heading text-3xl font-bold md:text-4xl">
            Total
          </h3>

          <span className="font-heading text-3xl font-bold md:text-4xl">
            {formatPrice(order.total)}
          </span>
        </div>

        {/* Action Buttons */}

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Link
            href="/products"
            className="
              flex min-h-16
              items-center
              justify-center
              rounded-xl
              bg-primary
              px-5 py-4
              text-center
              text-lg font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-primary-hover
            "
          >
            Continue shopping
          </Link>

          <Link
            href="/my-orders"
            className="
              flex min-h-16
              items-center
              justify-center
              rounded-xl
              border border-primary
              px-5 py-4
              text-center
              text-lg font-semibold
              text-primary
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-primary
              hover:text-white
            "
          >
            View my orders
          </Link>
        </div>
      </section>
    </div>
  );
}

export default function OrderSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[60vh] items-center justify-center">
          <p className="text-lg text-primary">
            Loading order details...
          </p>
        </div>
      }
    >
      <OrderSuccessContent />
    </Suspense>
  );
} 