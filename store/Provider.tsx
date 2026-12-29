"use client";

import {
  type ReactNode,
  useEffect,
  useState,
} from "react";

import { Provider } from "react-redux";

import { makeStore, type AppStore } from "./index";

import {
  login,
  logout,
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

import {
  createClient,
} from "@/lib/supabase/client";

import {
  mapAuthUser,
} from "@/services/auth.service";

interface StoreProviderProps {
  children: ReactNode;
}

// ==========================================
// LOCAL ORDER STORAGE
// ==========================================

const ORDERS_KEY = "shopify_orders";

function getOrdersKey(
  userId: string | null
) {
  return `${ORDERS_KEY}_${userId ?? "guest"}`;
}

// ==========================================
// RESTORE SAVED ORDERS
// ==========================================

function getSavedOrders(
  userId: string | null
): Order[] {
  const savedOrders = localStorage.getItem(
    getOrdersKey(userId)
  );

  if (!savedOrders) {
    return [];
  }

  const parsedOrders: unknown =
    JSON.parse(savedOrders);

  if (!Array.isArray(parsedOrders)) {
    return [];
  }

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

  return validOrders;
}

// ==========================================
// REDUX STORE PROVIDER
// ==========================================

export default function StoreProvider({
  children,
}: StoreProviderProps) {
  const [store, setStore] =
    useState<AppStore | null>(null);

  const [isReady, setIsReady] =
    useState(false);

  const [authError, setAuthError] =
    useState("");

  const [cartError, setCartError] =
    useState("");

  const [storageError, setStorageError] =
    useState(false);

  useEffect(() => {
    // Create Redux store after mounting

    const appStore = makeStore();

    const supabase = createClient();

    let isActive = true;

    let currentUserId: string | null = null;

    let authInitialized = false;

    let cartRequestId = 0;

    let cartTimer:
      | ReturnType<typeof setTimeout>
      | undefined;

    let restoringOrders = false;

    let previousOrders =
      appStore.getState().orders.orders;

    // ==========================================
    // RESTORE USER-SPECIFIC LOCAL ORDERS
    // ==========================================

    const restoreUserOrders = (
      userId: string | null
    ) => {
      restoringOrders = true;

      try {
        const savedOrders =
          getSavedOrders(userId);

        appStore.dispatch(
          restoreOrders(savedOrders)
        );
      } catch (error) {
        console.error(
          "Order restore error:",
          error
        );

        appStore.dispatch(
          restoreOrders([])
        );

        if (isActive) {
          setStorageError(true);
        }
      } finally {
        previousOrders =
          appStore.getState().orders.orders;

        restoringOrders = false;
      }
    };

    // ==========================================
    // RETRIEVE CART FROM SUPABASE
    // ==========================================

    const initializeCart = async (
      requestId: number
    ) => {
      try {
        const cartItems =
          await getCartItems();

        if (
          !isActive ||
          requestId !== cartRequestId
        ) {
          return;
        }

        appStore.dispatch(
          restoreCart(cartItems)
        );

        setCartError("");

      } catch (error) {
        console.error(
          "Supabase cart error:",
          error
        );

        if (
          isActive &&
          requestId === cartRequestId
        ) {
          setCartError(
            "Unable to load the shopping cart."
          );
        }
      } finally {
        if (
          isActive &&
          requestId === cartRequestId
        ) {
          setStore(appStore);

          setIsReady(true);
        }
      }
    };

    // ==========================================
    // SCHEDULE CART LOADING
    // ==========================================

    const scheduleCartLoad = () => {
      const requestId = ++cartRequestId;

      if (cartTimer !== undefined) {
        clearTimeout(cartTimer);
      }

      setCartError("");

      cartTimer = setTimeout(() => {
        if (isActive) {
          void initializeCart(requestId);
        }
      }, 0);
    };

    // ==========================================
    // PERSIST REDUX ORDERS
    // ==========================================

    const unsubscribeStore =
      appStore.subscribe(() => {
        if (
          !isActive ||
          !authInitialized ||
          restoringOrders
        ) {
          return;
        }

        const { orders } =
          appStore.getState();

        // Save only when orders change

        if (orders.orders === previousOrders) {
          return;
        }

        previousOrders = orders.orders;

        try {
          localStorage.setItem(
            getOrdersKey(currentUserId),
            JSON.stringify(orders.orders)
          );

          setStorageError(false);

        } catch (error) {
          console.error(
            "Order storage error:",
            error
          );

          setStorageError(true);
        }
      });

    // ==========================================
    // SUPABASE AUTHENTICATION LISTENER
    // ==========================================

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!isActive) {
          return;
        }

        try {
          const nextUserId =
            session?.user?.id ?? null;

          const userChanged =
            !authInitialized ||
            currentUserId !== nextUserId;

          currentUserId = nextUserId;

          setAuthError("");

          // Authenticated user

          if (session?.user) {
            const user = mapAuthUser(
              session.user
            );

            appStore.dispatch(
              login({
                user,
                rememberMe: true,
              })
            );

          } else {
            // Guest or logged-out user

            appStore.dispatch(
              logout()
            );
          }

          // Restore orders and cart on
          // initial load or account change

          if (userChanged) {
            restoreUserOrders(
              currentUserId
            );

            appStore.dispatch(
              restoreCart([])
            );

            authInitialized = true;

            scheduleCartLoad();
          }

        } catch (error) {
          console.error(
            "Authentication session error:",
            error
          );

          if (isActive) {
            appStore.dispatch(
              logout()
            );

            setAuthError(
              "Unable to restore your login session."
            );

            setStore(appStore);

            setIsReady(true);
          }
        }
      }
    );

    // ==========================================
    // CLEANUP
    // ==========================================

    return () => {
      isActive = false;

      cartRequestId++;

      if (cartTimer !== undefined) {
        clearTimeout(cartTimer);
      }

      subscription.unsubscribe();

      unsubscribeStore();
    };
  }, []);

  // ==========================================
  // INITIAL APPLICATION LOADING
  // ==========================================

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

  // ==========================================
  // APPLICATION PROVIDER
  // ==========================================

  return (
    <Provider store={store}>

      {/* Authentication Error */}

      {authError && (
        <div
          role="alert"
          className="bg-red-50 p-4 text-center text-red-700"
        >
          {authError}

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

      {/* Shopping Cart Error */}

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

      {/* Local Storage Error */}

      {storageError && (
        <div
          role="alert"
          className="bg-amber-100 p-3 text-center text-sm text-amber-900"
        >
          Local order storage is unavailable.
        </div>
      )}

      {/* Application Pages */}

      {children}

    </Provider>
  );
}