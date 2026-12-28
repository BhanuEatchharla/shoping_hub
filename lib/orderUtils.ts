import type { CartItem } from "@/store/slices/cartSlice";

import type {
  Order,
  ShippingAddress,
} from "@/store/slices/orderSlice";

import {
  getCartSubtotal,
  getShippingCharge,
  getCartTotal,
} from "@/lib/cartUtils";

// Generate unique demo order ID

export const generateOrderId = (): string => {
  const uniqueId = crypto
    .randomUUID()
    .replaceAll("-", "")
    .toUpperCase();

  return `SH${uniqueId.slice(0, 12)}`;
};

// Format order date

export const formatOrderDate = (
  date: string
): string => {
  return new Date(date).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};

// Create complete order object

export const createOrder = (
  items: CartItem[],
  shippingAddress: ShippingAddress
): Order => {
  if (items.length === 0) {
    throw new Error(
      "Cannot create an order with an empty cart"
    );
  }

  return {
    id: generateOrderId(),

    items: items.map((item) => ({
      ...item,
      images: [...item.images],
    })),

    shippingAddress: {
      ...shippingAddress,
    },

    subtotal: getCartSubtotal(items),

    shipping: getShippingCharge(),

    total: getCartTotal(items),

    status: "Confirmed",

    createdAt: new Date().toISOString(),
  };
};