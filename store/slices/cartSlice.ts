import {
  createSlice,
  PayloadAction,
} from "@reduxjs/toolkit";

import type { Product } from "@/lib/products";

export interface CartItem extends Product {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",

  initialState,

  reducers: {
    // Add product to cart

    addToCart: (
      state,
      action: PayloadAction<{
        product: Product;
        quantity?: number;
      }>
    ) => {
      const {
        product,
        quantity = 1,
      } = action.payload;

      if (
        !Number.isSafeInteger(quantity) ||
        quantity < 1
      ) {
        return;
      }

      const existingProduct = state.items.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        existingProduct.quantity += quantity;
      } else {
        state.items.push({
          ...product,
          quantity,
        });
      }
    },

    // Increase quantity

    increaseQuantity: (
      state,
      action: PayloadAction<number>
    ) => {
      const product = state.items.find(
        (item) => item.id === action.payload
      );

      if (product) {
        product.quantity += 1;
      }
    },

    // Decrease quantity

    decreaseQuantity: (
      state,
      action: PayloadAction<number>
    ) => {
      const product = state.items.find(
        (item) => item.id === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    // Remove product

    removeFromCart: (
      state,
      action: PayloadAction<number>
    ) => {
      state.items = state.items.filter(
        (item) => item.id !== action.payload
      );
    },

    // Clear entire cart

    clearCart: (state) => {
      state.items = [];
    },

    // Restore cart from LocalStorage

    restoreCart: (
      state,
      action: PayloadAction<CartItem[]>
    ) => {
      state.items = action.payload;
    },
  },
});

export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
  restoreCart,
} = cartSlice.actions;

export default cartSlice.reducer;