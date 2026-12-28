import type { CartItem } from "@/store/slices/cartSlice";

// Calculate total product quantity

export const getCartCount = (
  items: CartItem[]
): number => {
  return items.reduce(
    (total, item) => total + item.quantity,
    0
  );
};

// Calculate individual product total

export const getItemTotal = (
  item: CartItem
): number => {
  return item.price * item.quantity;
};

// Calculate cart subtotal

export const getCartSubtotal = (
  items: CartItem[]
): number => {
  return items.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );
};

// Free shipping on all orders

export const getShippingCharge = (): number => {
  return 0;
};

// Calculate final cart amount

export const getCartTotal = (
  items: CartItem[]
): number => {
  const subtotal = getCartSubtotal(items);

  const shipping = getShippingCharge();

  return subtotal + shipping;
};