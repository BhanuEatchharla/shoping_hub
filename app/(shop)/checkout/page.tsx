"use client";

import {
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import CheckoutForm from "@/components/checkout/CheckoutForm";

import OrderSummary from "@/components/cart/OrderSummary";

import EmptyCart from "@/components/cart/EmptyCart";

import { saveMyOrder } from "@/services/myOrders.service";

import { useAppDispatch } from "@/store/hooks";

import {
  placeOrder,
  type ShippingAddress,
} from "@/store/slices/orderSlice";

import { createOrder } from "@/lib/orderUtils";

import { useCart } from "@/hooks/useCart";

export default function CheckoutPage() {
  const router = useRouter();

  const dispatch = useAppDispatch();

  const {
    cartItems,
    clearPurchasedCart,
  } = useCart();

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [error, setError] =
    useState("");

  const [savedOrderId, setSavedOrderId] =
    useState<string | null>(null);

  const submittingRef = useRef(false);

  // ==========================================
  // PLACE ORDER
  // ==========================================

  const handlePlaceOrder = async (
    shippingAddress: ShippingAddress
  ) => {
    if (
      submittingRef.current ||
      cartItems.length === 0 ||
      savedOrderId
    ) {
      return;
    }

    submittingRef.current = true;

    setIsSubmitting(true);

    setError("");

    let orderSaved = false;

    try {
      // Step 1: Create order

      const newOrder = createOrder(
        cartItems,
        shippingAddress
      );

      // Step 2: Get purchased product IDs

      const productIds = cartItems.map(
        (item) => item.id
      );

      // Step 3: Store order in Supabase

      await saveMyOrder(newOrder);

      orderSaved = true;

      setSavedOrderId(newOrder.id);

      console.log(
        "Order stored in Supabase:",
        newOrder.id
      );

      // Step 4: Update Redux order history

      dispatch(placeOrder(newOrder));

      // Step 5: Clear purchased cart items

      const success =
        await clearPurchasedCart(productIds);

      if (!success) {
        throw new Error(
          "Your order was saved, but the cart could not be cleared."
        );
      }

      console.log(
        "Purchased cart items cleared successfully."
      );

      // Step 6: Redirect to order success page

      router.replace(
        `/success?orderId=${encodeURIComponent(
          newOrder.id
        )}`
      );
    } catch (error) {
      console.error(
        "Checkout error:",
        error
      );

      if (orderSaved) {
        setError(
          "Your order was saved successfully, but checkout could not finish. Please check your cart before ordering again."
        );
      } else {
        setError(
          error instanceof Error
            ? error.message
            : "Unable to place your order."
        );

        submittingRef.current = false;
      }

      setIsSubmitting(false);
    }
  };

  // ==========================================
  // ORDER SAVED BUT CHECKOUT INCOMPLETE
  // ==========================================

  if (savedOrderId && error) {
    return (
      <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center gap-5 px-5 text-center">
        <h1 className="font-heading text-4xl font-bold">
          Order saved
        </h1>

        <p className="text-lg font-semibold text-primary">
          Order #{savedOrderId}
        </p>

        <p
          role="alert"
          className="rounded-xl bg-amber-50 p-4 text-amber-800"
        >
          {error}
        </p>

        <button
          type="button"
          onClick={() =>
            router.replace(
              `/success?orderId=${encodeURIComponent(
                savedOrderId
              )}`
            )
          }
          className="rounded-xl bg-primary px-8 py-4 font-semibold text-white transition hover:opacity-90"
        >
          View order confirmation
        </button>
      </div>
    );
  }

  // ==========================================
  // REDIRECT LOADING
  // ==========================================

  if (isSubmitting && cartItems.length === 0) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-lg text-primary">
          Opening order confirmation...
        </p>
      </div>
    );
  }

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (cartItems.length === 0) {
    return <EmptyCart />;
  }

  // ==========================================
  // CHECKOUT UI
  // ==========================================

  return (
    <div className="animate-fade-up mx-auto w-full max-w-[1600px] px-5 py-10 md:px-10 md:py-12">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12 xl:gap-16">

        {/* Checkout Form */}

        <section>
          <h1 className="mb-10 font-heading text-5xl font-bold tracking-tight md:text-6xl xl:text-7xl">
            Checkout
          </h1>

          <CheckoutForm
            onPlaceOrder={handlePlaceOrder}
          />

          {error && (
            <p
              role="alert"
              className="mt-5 rounded-xl bg-red-50 p-4 text-red-600"
            >
              {error}
            </p>
          )}
        </section>

        {/* Order Summary */}

        <aside className="lg:sticky lg:top-8">
          <OrderSummary
            items={cartItems}
            variant="checkout"
            formId="checkout-form"
            loading={isSubmitting}
          />
        </aside>
      </div>
    </div>
  );
}