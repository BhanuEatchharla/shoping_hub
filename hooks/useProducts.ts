"use client";

import {
  useCallback,
  useEffect,
  useState,
} from "react";

import { getProducts } from "@/services/product.service";

import type { Product } from "@/lib/products";

export function useProducts() {
  const [products, setProducts] =
    useState<Product[]>([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [requestId, setRequestId] =
    useState(0);

  const refetch = useCallback(() => {
    setRequestId((previous) => previous + 1);
  }, []);

  useEffect(() => {
    let isActive = true;

    const fetchProducts = async () => {
      try {
        setLoading(true);

        setError(null);

        const data = await getProducts();

        if (isActive) {
          setProducts(data);
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : "Failed to load products."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isActive = false;
    };
  }, [requestId]);

  return {
    products,
    loading,
    error,
    refetch,
  };
}