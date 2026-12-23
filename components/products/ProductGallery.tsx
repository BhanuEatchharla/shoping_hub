"use client";

import { useState } from "react";

import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export default function ProductGallery({
  images,
  productName,
}: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] =
    useState(0);

  const selectedImage =
    images[selectedIndex] ?? images[0];

  // ==========================================
  // IMAGE UNAVAILABLE
  // ==========================================

  if (!selectedImage) {
    return (
      <div className="flex aspect-[1.3] items-center justify-center rounded-2xl bg-secondary/40">
        <p className="text-text-secondary">
          Product image unavailable
        </p>
      </div>
    );
  }

  return (
    <div className="w-full">

      {/* Main Product Image */}

      <div
        className="
          group relative
          aspect-[1.3]
          w-full
          overflow-hidden
          rounded-2xl
          bg-[#eee4d6]
        "
      >
        <Image
          key={selectedImage}
          src={selectedImage}
          alt={`${productName} view ${selectedIndex + 1}`}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 55vw"
          className="
            animate-fade-in
            object-contain
            transition-transform
            duration-500
            ease-out
            group-hover:scale-105
          "
        />
      </div>

      {/* Thumbnail Images */}

      {images.length > 1 && (
        <div className="mt-5 grid grid-cols-4 gap-3 md:gap-4">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              aria-label={`View ${productName} image ${index + 1}`}
              aria-pressed={selectedIndex === index}
              onClick={() =>
                setSelectedIndex(index)
              }
              className={`
                relative
                aspect-square
                overflow-hidden
                rounded-xl
                border-2
                transition-all
                duration-300
                hover:-translate-y-1
                ${
                  selectedIndex === index
                    ? "border-primary ring-1 ring-primary"
                    : "border-transparent hover:border-primary/50"
                }
              `}
            >
              <Image
                src={image}
                alt={`${productName} thumbnail ${index + 1}`}
                fill
                sizes="(max-width: 1024px) 25vw, 14vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}