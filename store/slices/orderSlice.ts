import {
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

import type { CartItem } from "./cartSlice";

// Customer shipping information

export interface ShippingAddress {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pinCode: string;
}

// Available order statuses

export type OrderStatus =
  | "Confirmed"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Cancelled";

// Individual order information

export interface Order {
  id: string;

  items: CartItem[];

  shippingAddress: ShippingAddress;

  subtotal: number;

  shipping: number;

  total: number;

  status: OrderStatus;

  createdAt: string;
}

// Redux order state

export interface OrderState {
  orders: Order[];
}

const initialState: OrderState = {
  orders: [],
};

const orderSlice = createSlice({
  name: "orders",

  initialState,

  reducers: {
    // Create new order

    placeOrder: (
      state,
      action: PayloadAction<Order>
    ) => {
      state.orders.unshift(action.payload);
    },

    // Restore orders from LocalStorage

    restoreOrders: (
      state,
      action: PayloadAction<Order[]>
    ) => {
      state.orders = action.payload;
    },

    // Update existing order status

    updateOrderStatus: (
      state,
      action: PayloadAction<{
        orderId: string;
        status: OrderStatus;
      }>
    ) => {
      const order = state.orders.find(
        (item) =>
          item.id === action.payload.orderId
      );

      if (order) {
        order.status = action.payload.status;
      }
    },
  },
});

export const {
  placeOrder,
  restoreOrders,
  updateOrderStatus,
} = orderSlice.actions;

export default orderSlice.reducer;