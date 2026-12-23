"use client";

import { useState } from "react";

import Image from "next/image";

import Link from "next/link";

import {
  ChevronDown,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import type {
  Order,
} from "@/store/slices/orderSlice";

import OrderStatusBadge from "@/components/orders/OrderStatusBadge";

import { formatPrice } from "@/lib/products";

import { formatOrderDate } from "@/lib/orderUtils";

import { getItemTotal } from "@/lib/cartUtils";

interface OrderCardProps {
  order: Order;

  defaultExpanded?: boolean;
}

export default function OrderCard({
  order,
  defaultExpanded = false,
}: OrderCardProps) {
  const [isExpanded, setIsExpanded] =
    useState(defaultExpanded);

  const [showDetails, setShowDetails] =
    useState(false);

  const toggleOrder = () => {
    setIsExpanded((previous) => !previous);
  };

  const toggleDetails = () => {
    setShowDetails((previous) => !previous);
  };

  const visibleItems = isExpanded
    ? order.items
    : order.items.slice(0, 1);

  return (
    <article
      className="
        overflow-hidden
        rounded-2xl
        border border-neutral-400
        bg-background
        p-5
        transition-all
        duration-300
        hover:border-primary/60
        md:p-7
        xl:p-8
      "
    >
      {/* Order Header */}

      <button
        type="button"
        onClick={toggleOrder}
        aria-expanded={isExpanded}
        aria-label={`Toggle order ${order.id}`}
        className="
          flex w-full
          flex-wrap
          items-center
          justify-between
          gap-4
          text-left
        "
      >
        {/* Order ID */}

        <span
          className="
            font-heading
            text-xl
            font-bold
            break-all
            text-foreground
            md:text-2xl
            xl:text-3xl
          "
        >
          Order #{order.id}
        </span>

        {/* Order Date */}

        <span
          className="
            text-sm
            text-foreground
            md:text-base
            xl:text-lg
          "
        >
          {formatOrderDate(order.createdAt)}
        </span>

        {/* Order Status */}

        <div className="flex items-center gap-4">
          <OrderStatusBadge
            status={order.status}
          />

          <ChevronDown
            size={25}
            strokeWidth={1.8}
            className={`
              transition-transform
              duration-300
              ${
                isExpanded
                  ? "rotate-180"
                  : "rotate-0"
              }
            `}
          />
        </div>
      </button>

      {/* Divider */}

      <div className="my-5 h-px w-full bg-neutral-300" />

      {/* Purchased Products */}

      <div className="space-y-5">
        {visibleItems.map((item) => (
          <div
            key={item.id}
            className="
              flex items-center
              gap-4
              md:gap-6
            "
          >
            {/* Product Image */}

            <Link
              href={`/products/${item.id}`}
              className="
                group
                relative
                aspect-[1.5]
                w-24 shrink-0
                overflow-hidden
                rounded-xl
                bg-[#eee4d6]
                sm:w-32
                xl:w-44
              "
            >
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="176px"
                className="
                  object-cover
                  transition-transform
                  duration-500
                  group-hover:scale-105
                "
              />
            </Link>

            {/* Product Name and Quantity */}

            <div className="min-w-0 flex-1">
              <Link
                href={`/products/${item.id}`}
                className="
                  font-heading
                  text-lg
                  font-bold
                  text-foreground
                  transition-colors
                  hover:text-primary
                  md:text-2xl
                "
              >
                {item.name}
              </Link>

              <p className="mt-1 text-sm text-text-secondary md:text-lg">
                Qty: {item.quantity}
              </p>
            </div>

            {/* Product Amount */}

            <p
              className="
                shrink-0
                font-heading
                text-lg
                font-bold
                text-foreground
                md:text-2xl
              "
            >
              {formatPrice(getItemTotal(item))}
            </p>
          </div>
        ))}
      </div>

      {/* Remaining Products Count */}

      {!isExpanded && order.items.length > 1 && (
        <button
          type="button"
          onClick={toggleOrder}
          className="
            mt-4
            text-sm
            font-medium
            text-primary
            underline
            underline-offset-4
          "
        >
          + {order.items.length - 1} more{" "}
          {order.items.length - 1 === 1
            ? "product"
            : "products"}
        </button>
      )}

      {/* Expanded Order Information */}

      {isExpanded && (
        <div className="animate-fade-up">

          {/* Total Amount */}

          <div className="mt-5 flex items-center justify-between border-t border-neutral-300 pt-5">
            <h3
              className="
                font-heading
                text-2xl
                font-bold
                text-foreground
                md:text-3xl
              "
            >
              Total
            </h3>

            <span
              className="
                font-heading
                text-2xl
                font-bold
                text-foreground
                md:text-3xl
              "
            >
              {formatPrice(order.total)}
            </span>
          </div>

          {/* Shipping Details */}

          {showDetails && (
            <div
              className="
                animate-fade-up
                mt-6
                rounded-xl
                border border-neutral-200
                bg-white/60
                p-5
                md:p-6
              "
            >
              <h3 className="mb-5 font-heading text-2xl font-bold">
                Shipping details
              </h3>

              {/* Customer Address */}

              <div className="flex items-start gap-3">
                <MapPin
                  size={23}
                  strokeWidth={1.6}
                  className="mt-1 shrink-0 text-primary"
                />

                <div>
                  <p className="font-semibold">
                    {order.shippingAddress.fullName}
                  </p>

                  <p className="mt-1 break-words text-text-secondary">
                    {order.shippingAddress.address}
                  </p>

                  <p className="text-text-secondary">
                    {order.shippingAddress.city},{" "}
                    {order.shippingAddress.pinCode}
                  </p>

                  <p className="text-text-secondary">
                    India
                  </p>
                </div>
              </div>

              {/* Phone Number */}

              <div className="mt-5 flex items-center gap-3">
                <Phone
                  size={20}
                  strokeWidth={1.6}
                  className="shrink-0 text-primary"
                />

                <span>
                  +91 {order.shippingAddress.phone}
                </span>
              </div>

              {/* Email Address */}

              <div className="mt-4 flex items-center gap-3">
                <Mail
                  size={20}
                  strokeWidth={1.6}
                  className="shrink-0 text-primary"
                />

                <span className="break-all">
                  {order.shippingAddress.email}
                </span>
              </div>

              {/* Amount Summary */}

              <div className="mt-6 space-y-3 border-t border-neutral-300 pt-5">
                <div className="flex justify-between gap-3">
                  <span>Subtotal</span>

                  <span className="font-semibold">
                    {formatPrice(order.subtotal)}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span>Shipping</span>

                  <span className="font-semibold text-primary">
                    {order.shipping === 0
                      ? "Free"
                      : formatPrice(order.shipping)}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* View Order Details Button */}

          <button
            type="button"
            onClick={toggleDetails}
            aria-expanded={showDetails}
            className="
              mt-6
              flex min-h-14
              w-full
              items-center
              justify-center
              rounded-xl
              bg-primary
              px-5 py-4
              text-lg
              font-semibold
              text-white
              transition-all
              duration-300
              hover:-translate-y-0.5
              hover:bg-primary-hover
              active:scale-[0.98]
              md:text-xl
            "
          >
            {showDetails
              ? "Hide order details"
              : "View order details"}
          </button>
        </div>
      )}
    </article>
  );
}