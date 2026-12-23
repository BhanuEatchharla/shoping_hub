"use client";

import {
  type ReactNode,
  useEffect,
  useState,
} from "react";

import { Provider } from "react-redux";

import { makeStore, type AppStore } from "./index";

import {
  restoreAuth,
  type User,
} from "./slices/authSlice";

import {
  restoreCart,
} from "./slices/cartSlice";

import {
  restoreOrders,
  type Order,
} from "./slices/orderSlice";

import {
  getCartItems,
} from "@/services/cart.service";

interface StoreProviderProps {
  children: ReactNode;
}

const PROFILE_KEY = "shopify_profile";

const AUTH_KEY = "shopify_auth";

const ORDERS_KEY = "shopify_orders";

export default function StoreProvider({
  children,
}: StoreProviderProps) {
  // Created in the effect, not during render: configureStore calls
  // Math.random(), which Cache Components forbids during prerendering.
  const [store, setStore] =
    useState<AppStore | null>(null);

  const [isReady, setIsReady] =
    useState(false);

  const [cartError, setCartError] =
    useState("");

  const [storageError, setStorageError] =
    useState(false);

  useEffect(() => {
    const store = makeStore();

    let isActive = true;

    // Collected synchronously, applied to state after the async load
    let restoreFailed = false;

    // Restore existing demo profile

    try {
      const savedProfile =
        localStorage.getItem(PROFILE_KEY);

      const remembered =
        localStorage.getItem(AUTH_KEY) === "true";

      const currentSession =
        sessionStorage.getItem(AUTH_KEY) === "true";

      if (savedProfile) {
        const user: User = JSON.parse(savedProfile);

        if (
          typeof user.name === "string" &&
          typeof user.email === "string" &&
          typeof user.phone === "string"
        ) {
          store.dispatch(
            restoreAuth({
              user,

              isAuthenticated:
                remembered || currentSession,

              rememberMe: remembered,
            })
          );
        }
      }
    } catch (error) {
      console.error(
        "Profile restore error:",
        error
      );

      restoreFailed = true;
    }

    // Restore existing local orders

    try {
      const savedOrders =
        localStorage.getItem(ORDERS_KEY);

      if (savedOrders) {
        const parsedOrders: unknown =
          JSON.parse(savedOrders);

        if (Array.isArray(parsedOrders)) {
          const validOrders: Order[] =
            parsedOrders.filter(
              (order) =>
                order &&
                typeof order.id === "string" &&
                Array.isArray(order.items) &&
                order.items.length > 0 &&
                order.items.every(
                  (item: {
                    name: string;
                    image: string;
                    price: number;
                    quantity: number;
                  }) =>
                    item &&
                    typeof item.name === "string" &&
                    typeof item.image === "string" &&
                    Number.isFinite(item.price) &&
                    Number.isSafeInteger(
                      item.quantity
                    ) &&
                    item.quantity > 0
                ) &&
                typeof order.shippingAddress
                  ?.fullName === "string" &&
                Number.isFinite(order.subtotal) &&
                Number.isFinite(order.shipping) &&
                Number.isFinite(order.total) &&
                typeof order.createdAt === "string"
            );

          store.dispatch(
            restoreOrders(validOrders)
          );
        }
      }
    } catch (error) {
      console.error(
        "Order restore error:",
        error
      );

      restoreFailed = true;
    }

    // Retrieve cart directly from Supabase

    const initializeCart = async () => {
      try {
        const cartItems =
          await getCartItems();

        if (isActive) {
          store.dispatch(
            restoreCart(cartItems)
          );
        }
      } catch (error) {
        console.error(
          "Supabase cart error:",
          error
        );

        if (isActive) {
          setCartError(
            "Unable to load the shopping cart."
          );
        }
      } finally {
        if (isActive) {
          if (restoreFailed) {
            setStorageError(true);
          }

          setStore(store);

          setIsReady(true);
        }
      }
    };

    initializeCart();

    // Persist demo profile and orders only

    const unsubscribe = store.subscribe(() => {
      const { auth, orders } =
        store.getState();

      try {
        if (auth.user) {
          localStorage.setItem(
            PROFILE_KEY,
            JSON.stringify(auth.user)
          );
        }

        if (auth.isAuthenticated) {
          if (auth.rememberMe) {
            localStorage.setItem(
              AUTH_KEY,
              "true"
            );

            sessionStorage.removeItem(
              AUTH_KEY
            );
          } else {
            sessionStorage.setItem(
              AUTH_KEY,
              "true"
            );

            localStorage.removeItem(
              AUTH_KEY
            );
          }
        } else {
          localStorage.removeItem(AUTH_KEY);

          sessionStorage.removeItem(AUTH_KEY);
        }

        localStorage.setItem(
          ORDERS_KEY,
          JSON.stringify(orders.orders)
        );
      } catch (error) {
        console.error(
          "Local storage error:",
          error
        );

        setStorageError(true);
      }
    });

    return () => {
      isActive = false;

      unsubscribe();
    };
  }, []);

  if (!isReady || !store) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div
          role="status"
          aria-label="Loading application"
          className="h-10 w-10 animate-spin rounded-full border-4 border-secondary border-t-primary"
        />
      </div>
    );
  }

  return (
    <Provider store={store}>
      {cartError && (
        <div
          role="alert"
          className="bg-red-50 p-4 text-center text-red-700"
        >
          {cartError}

          <button
            type="button"
            onClick={() =>
              window.location.reload()
            }
            className="ml-3 font-semibold underline"
          >
            Retry
          </button>
        </div>
      )}

      {storageError && (
        <div
          role="alert"
          className="bg-amber-100 p-3 text-center text-sm text-amber-900"
        >
          Local profile or order storage is
          unavailable.
        </div>
      )}

      {children}
    </Provider>
  );
}