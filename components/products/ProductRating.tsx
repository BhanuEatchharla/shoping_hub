import { Star } from "lucide-react";

interface ProductRatingProps {
  rating: number;
  reviews: number;
}

export default function ProductRating({
  rating,
  reviews,
}: ProductRatingProps) {
  const safeRating = Math.max(
    0,
    Math.min(5, rating)
  );

  return (
    <div className="flex flex-wrap items-center gap-3">

      {/* Rating Number */}

      <span className="text-xl font-bold text-foreground md:text-2xl">
        {safeRating.toFixed(1)}
      </span>

      {/* Rating Stars */}

      <div
        role="img"
        aria-label={`${safeRating} out of 5 stars`}
        className="flex items-center gap-1"
      >
        {Array.from({ length: 5 }).map(
          (_, index) => {
            const fillPercentage =
              Math.max(
                0,
                Math.min(1, safeRating - index)
              ) * 100;

            return (
              <div
                key={index}
                className="relative h-6 w-6"
              >
                {/* Empty Star */}

                <Star
                  size={24}
                  strokeWidth={1.5}
                  className="absolute top-0 left-0 text-primary"
                  aria-hidden="true"
                />

                {/* Filled Star */}

                <div
                  className="absolute top-0 left-0 h-full overflow-hidden"
                  style={{
                    width: `${fillPercentage}%`,
                  }}
                >
                  <Star
                    size={24}
                    strokeWidth={1.5}
                    className="min-w-6 fill-primary text-primary"
                    aria-hidden="true"
                  />
                </div>
              </div>
            );
          }
        )}
      </div>

      {/* Reviews */}

      <span className="text-base text-foreground md:text-xl">
        ({reviews.toLocaleString("en-IN")} reviews)
      </span>
    </div>
  );
}