"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import Link from "next/link";

import { Check } from "lucide-react";

import Button from "@/components/common/Button";

import {
  formatPrice,
  type Product,
} from "@/lib/products";

import { useCart } from "@/hooks/useCart";

interface ProductCardProps {
  product: Product;

  variant?: "home" | "products";
}

export default function ProductCard({
  product,
  variant = "products",
}: ProductCardProps) {
  const {
    addProduct,
    loading,
    error,
  } = useCart();

  const [isAdded, setIsAdded] =
    useState(false);

  const timeoutRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  // Add product to Supabase

  const handleAddToCart = async () => {
    setIsAdded(false);

    const success = await addProduct(
      product.id,
      1
    );

    if (!success) return;

    setIsAdded(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      setIsAdded(false);
    }, 1500);
  };

  return (
    <article className="group flex h-full flex-col">

      {/* Product Image */}

      <Link href={`/products/${product.id}`}>
        <div
          className={`
            relative w-full
            overflow-hidden rounded-xl
            bg-[#eee5d8]
            ${
              variant === "home"
                ? "aspect-[1.25]"
                : "aspect-[4/5]"
            }
          `}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="
              (max-width: 640px) 50vw,
              (max-width: 1024px) 33vw,
              25vw
            "
            className="
              object-cover
              transition-transform
              duration-500
              group-hover:scale-105
            "
          />
        </div>
      </Link>

      {/* Product Information */}

      <div className="flex flex-1 flex-col pt-4">
        <Link href={`/products/${product.id}`}>
          <h3
            className="
              font-heading
              text-lg font-bold
              tracking-tight
              text-foreground
              transition-colors
              hover:text-primary
              sm:text-2xl
              xl:text-3xl
            "
          >
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 text-lg font-semibold sm:text-xl xl:text-2xl">
          {formatPrice(product.price)}
        </p>

        {/* Action Buttons */}

        <div className="mt-auto grid grid-cols-1 gap-3 pt-5 xl:grid-cols-2">
          <Link
            href={`/products/${product.id}`}
            className="
              flex min-h-12
              items-center justify-center
              rounded-xl
              border border-foreground
              px-2 py-3
              text-center text-sm
              font-medium
              transition-all duration-300
              hover:border-primary
              hover:bg-primary
              hover:text-white
              md:text-base
            "
          >
            View details
          </Link>

          <Button
            onClick={handleAddToCart}
            loading={loading}
            disabled={loading}
            className="min-h-12 px-2! py-3! text-sm! md:text-base!"
          >
            {loading ? (
              "Adding..."
            ) : isAdded ? (
              <>
                <Check size={18} />
                Added
              </>
            ) : (
              "Add to cart"
            )}
          </Button>
        </div>

        {error && (
          <p
            role="alert"
            className="mt-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}
      </div>
    </article>
  );
}