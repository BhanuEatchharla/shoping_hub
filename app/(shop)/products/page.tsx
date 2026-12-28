"use client";

import { useState } from "react";

import {
  SearchX,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import SearchBar from "@/components/common/SearchBar";

import Button from "@/components/common/Button";

import ProductCard from "@/components/products/ProductCard";

import { useProducts } from "@/hooks/useProducts";

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  // Retrieve products from Supabase

  const {
    products,
    loading,
    error,
    refetch,
  } = useProducts();

  const normalizedSearch =
    search.trim().toLowerCase();

  const filteredProducts = products.filter(
    (product) =>
      product.name
        .toLowerCase()
        .includes(normalizedSearch)
  );

  return (
    <div
      className="
        animate-fade-up
        mx-auto
        w-full
        max-w-[1600px]
        px-5 py-10
        md:px-10 md:py-12
      "
    >
      {/* Page Header */}

      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <h1 className="font-heading text-5xl font-bold tracking-tight md:text-6xl xl:text-7xl">
          All products
        </h1>

        <div className="w-full md:max-w-[450px]">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search products"
          />
        </div>
      </div>

      {/* Loading State */}

      {loading ? (
        <div
          role="status"
          className="flex min-h-[400px] flex-col items-center justify-center gap-4"
        >
          <LoaderCircle
            size={45}
            className="animate-spin text-primary"
          />

          <p className="text-lg text-text-secondary">
            Loading products...
          </p>
        </div>
      ) : error ? (
        // Error State

        <div
          role="alert"
          className="flex min-h-[400px] flex-col items-center justify-center text-center"
        >
          <AlertCircle
            size={48}
            className="mb-4 text-red-500"
          />

          <h2 className="font-heading text-3xl font-bold">
            Unable to load products
          </h2>

          <p className="mt-3 text-text-secondary">
            {error}
          </p>

          <Button
            onClick={refetch}
            className="mt-6"
          >
            Try again
          </Button>
        </div>
      ) : filteredProducts.length > 0 ? (
        // Display Supabase Products

        <>
          {normalizedSearch && (
            <p className="mb-6 text-sm text-text-secondary">
              {filteredProducts.length} products found
            </p>
          )}

          <div
            className="
              grid grid-cols-2
              gap-x-5 gap-y-10
              md:grid-cols-3
              md:gap-6
              lg:grid-cols-4
              xl:gap-7
            "
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="products"
              />
            ))}
          </div>
        </>
      ) : (
        // Empty State

        <div className="flex min-h-[400px] flex-col items-center justify-center text-center">
          <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-secondary/60">
            <SearchX
              size={42}
              strokeWidth={1.5}
              className="text-primary"
            />
          </div>

          <h2 className="font-heading text-3xl font-bold">
            No products found
          </h2>

          <p className="mt-3 text-text-secondary">
            {search
              ? "Try a different product name."
              : "No products are currently available."}
          </p>

          <Button
            onClick={() => {
              setSearch("");

              refetch();
            }}
            className="mt-6"
          >
            View all products
          </Button>
        </div>
      )}
    </div>
  );
}