"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";

import { getMyOrders } from "@/services/myOrders.service";

import { useAppSelector } from "@/store/hooks";

import type { Order } from "@/store/slices/orderSlice";

export function useMyOrders() {
  const localOrders = useAppSelector(
    (state) => state.orders.orders
  );

  const [databaseOrders, setDatabaseOrders] =
    useState<Order[]>([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(
    null
  );

  // Only sets state inside promise callbacks (after the request settles),
  // so it is safe to call from an effect.
  const loadOrders = useCallback(
    (isCancelled: () => boolean = () => false) =>
      getMyOrders()
        .then((data) => {
          if (isCancelled()) return;

          setDatabaseOrders(data);
          setError(null);
          setLoading(false);
        })
        .catch((err: unknown) => {
          if (isCancelled()) return;

          console.error("Orders fetch failed:", err);

          setError(
            err instanceof Error
              ? err.message
              : "Unable to load orders."
          );
          setLoading(false);
        }),
    []
  );

  useEffect(() => {
    let cancelled = false;

    void loadOrders(() => cancelled);

    return () => {
      cancelled = true;
    };
  }, [loadOrders]);

  // Called from event handlers (e.g. a retry button), where synchronous setState is fine.
  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError(null);

    await loadOrders();
  }, [loadOrders]);

  const orders = useMemo(() => {
    const orderMap = new Map<string, Order>();

    databaseOrders.forEach((order) => {
      orderMap.set(order.id, order);
    });

    localOrders.forEach((order) => {
      orderMap.set(order.id, order);
    });

    return Array.from(orderMap.values()).sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    );
  }, [databaseOrders, localOrders]);

  return {
    orders,
    loading,
    error,
    refetch: fetchOrders,
  };
}