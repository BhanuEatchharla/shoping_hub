import { createClient } from "@/lib/supabase/client";

import type { CartItem } from "@/store/slices/cartSlice";

import { getProducts } from "@/services/product.service";

// Retrieve all cart items

export const getCartItems =
  async (): Promise<CartItem[]> => {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("shopping_cart")
      .select(`
        id,
        product_id,
        quantity,
        created_at
      `)
      .order("created_at", {
        ascending: true,
      });

    if (error) {
      console.error(
        "Fetch cart error:",
        error.message
      );

      throw new Error(
        "Unable to retrieve cart items."
      );
    }

    if (!data || data.length === 0) {
      return [];
    }

    const products = await getProducts();

    const productMap = new Map(
      products.map((product) => [
        product.id,
        product,
      ])
    );

    const cartItems: CartItem[] = [];

    for (const item of data) {
      const product = productMap.get(
        item.product_id
      );

      if (product) {
        cartItems.push({
          ...product,

          quantity: item.quantity,
        });
      }
    }

    return cartItems;
  };

// Add product or change quantity

export const changeCartQuantity = async (
  productId: number,
  change: number
): Promise<void> => {
  const supabase = createClient();

  const { error } = await supabase.rpc(
    "change_cart_quantity",
    {
      p_product_id: productId,
      p_change: change,
    }
  );

  if (error) {
    console.error(
      "Cart quantity error:",
      error.message
    );

    throw new Error(
      "Unable to update cart quantity."
    );
  }
};

// Add product to cart

export const addCartItem = async (
  productId: number,
  quantity: number = 1
): Promise<void> => {
  if (
    !Number.isSafeInteger(quantity) ||
    quantity < 1
  ) {
    throw new Error("Invalid product quantity.");
  }

  await changeCartQuantity(
    productId,
    quantity
  );
};

// Increase quantity

export const increaseCartQuantity = async (
  productId: number
): Promise<void> => {
  await changeCartQuantity(productId, 1);
};

// Decrease quantity

export const decreaseCartQuantity = async (
  productId: number
): Promise<void> => {
  await changeCartQuantity(productId, -1);
};

// Remove individual product

export const removeCartItem = async (
  productId: number
): Promise<void> => {
  const supabase = createClient();

  const { error } = await supabase
    .from("shopping_cart")
    .delete()
    .eq("product_id", productId);

  if (error) {
    console.error(
      "Remove cart item error:",
      error.message
    );

    throw new Error(
      "Unable to remove product."
    );
  }
};

// Remove purchased products after checkout

export const clearPurchasedItems = async (
  productIds: number[]
): Promise<void> => {
  if (productIds.length === 0) return;

  const supabase = createClient();

  const { error } = await supabase
    .from("shopping_cart")
    .delete()
    .in("product_id", productIds);

  if (error) {
    console.error(
      "Clear cart error:",
      error.message
    );

    throw new Error(
      "Unable to clear shopping cart."
    );
  }
};