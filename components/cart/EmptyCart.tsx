import Link from "next/link";

import {
  ShoppingBag,
  ArrowRight,
} from "lucide-react";

export default function EmptyCart() {
  return (
    <section
      className="
        animate-fade-up
        flex min-h-[65vh]
        flex-col
        items-center
        justify-center
        px-6 py-16
        text-center
      "
    >
      {/* Empty Cart Icon */}

      <div
        className="
          mb-8
          flex h-32 w-32
          items-center
          justify-center
          rounded-full
          bg-secondary/60
          md:h-40 md:w-40
        "
      >
        <ShoppingBag
          size={68}
          strokeWidth={1.3}
          className="text-primary"
        />
      </div>

      {/* Heading */}

      <h1
        className="
          font-heading
          text-4xl
          font-bold
          tracking-tight
          text-foreground
          md:text-5xl
          xl:text-6xl
        "
      >
        Your cart is empty
      </h1>

      {/* Description */}

      <p
        className="
          mt-5
          max-w-md
          text-base
          leading-relaxed
          text-text-secondary
          md:text-lg
        "
      >
        Looks like you haven&apos;t added
        anything to your cart yet.
        Explore our collection and find
        your everyday essentials.
      </p>

      {/* Continue Shopping Button */}

      <Link
        href="/products"
        className="
          mt-8
          inline-flex
          items-center
          justify-center
          gap-3
          rounded-xl
          bg-primary
          px-8 py-4
          text-lg
          font-semibold
          text-white
          transition-all
          duration-300
          hover:-translate-y-1
          hover:bg-primary-hover
          active:scale-[0.98]
        "
      >
        Continue shopping

        <ArrowRight size={23} />
      </Link>
    </section>
  );
}