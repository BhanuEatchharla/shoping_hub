"use client";

import { useCallback, useRef, useState } from "react";

import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

import {
  restoreCart,
} from "@/store/slices/cartSlice";

import {
  getCartItems,
  addCartItem,
  increaseCartQuantity,
  decreaseCartQuantity,
  removeCartItem,
  clearPurchasedItems,
} from "@/services/cart.service";

// Serialize cart requests across components

let cartQueue: Promise<void> = Promise.resolve();

function queueCartOperation(
  operation: () => Promise<void>
) {
  const next = cartQueue.then(operation);

  cartQueue = next.catch(() => {});

  return next;
}

export function useCart() {
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState<string | null>(null);

  const busyRef = useRef(false);

  // Retrieve cart from Supabase

  const fetchCart = useCallback(async () => {
    const items = await getCartItems();

    dispatch(restoreCart(items));
  }, [dispatch]);

  // Common cart operation handler

  const runCartOperation = async (
    operation: () => Promise<void>
  ): Promise<boolean> => {
    if (busyRef.current) return false;

    busyRef.current = true;

    setLoading(true);

    setError(null);

    try {
      await queueCartOperation(async () => {
        await operation();

        await fetchCart();
      });

      return true;
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "Cart operation failed.";

      setError(message);

      return false;
    } finally {
      busyRef.current = false;

      setLoading(false);
    }
  };

  // Add to cart

  const addProduct = (
    productId: number,
    quantity: number = 1
  ) => {
    return runCartOperation(() =>
      addCartItem(productId, quantity)
    );
  };

  // Increase quantity

  const increaseQuantity = (
    productId: number
  ) => {
    return runCartOperation(() =>
      increaseCartQuantity(productId)
    );
  };

  // Decrease quantity

  const decreaseQuantity = (
    productId: number
  ) => {
    return runCartOperation(() =>
      decreaseCartQuantity(productId)
    );
  };

  // Remove product

  const removeProduct = (
    productId: number
  ) => {
    return runCartOperation(() =>
      removeCartItem(productId)
    );
  };

  // Clear purchased items

  const clearPurchasedCart = (
    productIds: number[]
  ) => {
    return runCartOperation(() =>
      clearPurchasedItems(productIds)
    );
  };

  return {
    cartItems,
    loading,
    error,
    fetchCart,
    addProduct,
    increaseQuantity,
    decreaseQuantity,
    removeProduct,
    clearPurchasedCart,
  };
}