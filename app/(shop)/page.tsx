"use client";

import Image from "next/image";

import Link from "next/link";

import {
  ArrowRight,
  LoaderCircle,
} from "lucide-react";

import ProductCard from "@/components/products/ProductCard";

import Button from "@/components/common/Button";

import { useProducts } from "@/hooks/useProducts";

export default function HomePage() {
  const {
    products,
    loading,
    error,
    refetch,
  } = useProducts();

  const featuredProducts =
    products.slice(0, 4);

  return (
    <div className="animate-fade-up">

      {/* Hero Section */}

      <section className="relative overflow-hidden bg-[#fcf6ef]">
        <div className="relative mx-auto grid max-w-[1800px] grid-cols-1 items-center md:grid-cols-2">

          {/* Hero Content */}

          <div className="relative z-10 px-6 py-12 md:px-10 md:py-16 xl:px-16">
            <h1 className="font-heading text-5xl font-bold tracking-tight text-black md:text-6xl xl:text-7xl">
              Everyday, elevated.
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-foreground md:text-xl xl:text-2xl">
              Thoughtfully designed essentials
              for modern life.
            </p>

            <Link
              href="/products"
              className="
                mt-8 inline-flex
                items-center gap-3
                rounded-xl bg-primary
                px-8 py-4
                text-lg font-semibold
                text-white
                transition-all duration-300
                hover:-translate-y-1
                hover:bg-primary-hover
              "
            >
              Shop now

              <ArrowRight size={25} />
            </Link>
          </div>

          {/* Hero Image */}

          <div className="relative h-64 w-full md:h-full md:min-h-[380px]">
            <Image
              src="/images/hero.png"
              alt="Premium ivory headphones"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 hidden bg-gradient-to-r from-[#fcf6ef] via-transparent to-transparent md:block" />
          </div>
        </div>
      </section>

      {/* Featured Products */}

      <section className="mx-auto max-w-[1600px] px-5 py-8 md:px-10">
        <div className="mb-7 flex items-center justify-between gap-4">
          <h2 className="font-heading text-3xl font-bold tracking-tight md:text-5xl">
            Featured Products
          </h2>

          <Link
            href="/products"
            className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-primary transition-opacity hover:opacity-70 md:text-lg"
          >
            View all

            <ArrowRight size={20} />
          </Link>
        </div>

        {/* Loading */}

        {loading ? (
          <div
            role="status"
            className="flex min-h-64 items-center justify-center"
          >
            <LoaderCircle
              size={42}
              className="animate-spin text-primary"
            />
          </div>
        ) : error ? (
          // Error

          <div
            role="alert"
            className="flex min-h-64 flex-col items-center justify-center gap-5"
          >
            <p className="text-red-600">
              {error}
            </p>

            <Button onClick={refetch}>
              Try again
            </Button>
          </div>
        ) : featuredProducts.length > 0 ? (
          // Products

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:gap-7 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="home"
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center text-text-secondary">
            No featured products available.
          </div>
        )}
      </section>
    </div>
  );
}