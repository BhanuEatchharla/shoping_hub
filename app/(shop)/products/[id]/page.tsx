// "use client";

// import {
//   useEffect,
//   useState,
// } from "react";

// import Link from "next/link";

// import { useParams } from "next/navigation";

// import {
//   Check,
//   ChevronRight,
//   LoaderCircle,
//   PackageSearch,
// } from "lucide-react";

// import Button from "@/components/common/Button";

// import QuantitySelector from "@/components/common/QuantitySelector";

// import ProductGallery from "@/components/products/ProductGallery";

// import ProductRating from "@/components/products/ProductRating";

// import {
//   formatPrice,
//   type Product,
// } from "@/lib/products";

// import {
//   fetchProductById,
// } from "@/services/product.service";

// import { useCart } from "@/hooks/useCart";

// export default function ProductDetailsPage() {
//   const params = useParams<{ id: string }>();

//   const productId = Number(params.id);

//   const [product, setProduct] =
//     useState<Product | null>(null);

//   const [loading, setLoading] =
//     useState(true);

//   const [error, setError] =
//     useState("");

//   const [quantity, setQuantity] =
//     useState(1);

//   const [isAdded, setIsAdded] =
//     useState(false);

//   const {
//     addProduct,
//     loading: cartLoading,
//     error: cartError,
//   } = useCart();

//   // Retrieve individual product

//   useEffect(() => {
//     let isActive = true;

//     const loadProduct = async () => {
//       try {
//         setLoading(true);

//         setError("");

//         setProduct(null);

//         setQuantity(1);

//         setIsAdded(false);

//         if (
//           !Number.isSafeInteger(productId) ||
//           productId < 1
//         ) {
//           return;
//         }

//         const data =
//           await fetchProductById(productId);

//         if (isActive) {
//           setProduct(data);
//         }
//       } catch (error) {
//         if (isActive) {
//           setError(
//             error instanceof Error
//               ? error.message
//               : "Unable to load product."
//           );
//         }
//       } finally {
//         if (isActive) {
//           setLoading(false);
//         }
//       }
//     };

//     loadProduct();

//     return () => {
//       isActive = false;
//     };
//   }, [productId]);

//   // Reset success message

//   useEffect(() => {
//     if (!isAdded) return;

//     const timer = setTimeout(() => {
//       setIsAdded(false);
//     }, 2000);

//     return () => clearTimeout(timer);
//   }, [isAdded]);

//   // Add selected quantity to Supabase

//   const handleAddToCart = async () => {
//     if (!product) return;

//     setIsAdded(false);

//     const success = await addProduct(
//       product.id,
//       quantity
//     );

//     if (success) {
//       setIsAdded(true);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="flex min-h-[60vh] items-center justify-center">
//         <LoaderCircle
//           size={45}
//           className="animate-spin text-primary"
//         />
//       </div>
//     );
//   }

//   if (error || !product) {
//     return (
//       <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center">
//         <PackageSearch
//           size={60}
//           className="text-primary"
//         />

//         <h1 className="font-heading text-4xl font-bold">
//           {error || "Product not found"}
//         </h1>

//         <Link
//           href="/products"
//           className="font-semibold text-primary underline"
//         >
//           Back to products
//         </Link>
//       </div>
//     );
//   }

//   return (
//     <div className="animate-fade-up mx-auto w-full max-w-[1600px] px-5 py-7 md:px-10 md:py-9">

//       {/* Breadcrumb */}

//       <nav className="mb-7 flex items-center gap-3 text-lg">
//         <Link
//           href="/products"
//           className="font-medium text-primary"
//         >
//           Products
//         </Link>

//         <ChevronRight size={18} />

//         <span>{product.name}</span>
//       </nav>

//       <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-16">

//         {/* Product Gallery */}

//         <ProductGallery
//           key={product.id}
//           images={
//             product.images.length > 0
//               ? product.images
//               : [product.image]
//           }
//           productName={product.name}
//         />

//         {/* Product Information */}

//         <div className="flex flex-col">
//           <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
//             {product.name}
//           </h1>

//           <div className="mt-6">
//             <ProductRating
//               rating={product.rating}
//               reviews={product.reviews}
//             />
//           </div>

//           <p className="mt-7 font-heading text-4xl font-bold md:text-5xl">
//             {formatPrice(product.price)}
//           </p>

//           <p className="mt-6 text-lg leading-relaxed md:text-xl xl:text-2xl">
//             {product.description}
//           </p>

//           {/* Quantity */}

//           <div className="mt-8">
//             <p className="mb-4 text-xl font-semibold">
//               Quantity
//             </p>

//             <QuantitySelector
//               quantity={quantity}
//               onIncrease={() =>
//                 setQuantity(
//                   (previous) => previous + 1
//                 )
//               }
//               onDecrease={() =>
//                 setQuantity(
//                   (previous) =>
//                     Math.max(1, previous - 1)
//                 )
//               }
//             />
//           </div>

//           {quantity > 1 && (
//             <p className="mt-5 text-xl font-semibold text-primary">
//               Total amount{" "}
//               {formatPrice(
//                 product.price * quantity
//               )}
//             </p>
//           )}

//           {/* Add To Cart */}

//           <div className="mt-10">
//             <Button
//               fullWidth
//               loading={cartLoading}
//               disabled={cartLoading}
//               onClick={handleAddToCart}
//               className="min-h-16 text-xl!"
//             >
//               {cartLoading ? (
//                 "Adding..."
//               ) : isAdded ? (
//                 <>
//                   <Check size={25} />
//                   Added to cart
//                 </>
//               ) : (
//                 "Add to cart"
//               )}
//             </Button>
//           </div>

//           {cartError && (
//             <p className="mt-4 text-red-600">
//               {cartError}
//             </p>
//           )}

//           <div className="mt-7 flex justify-center">
//             <Link
//               href="/products"
//               className="text-lg font-semibold text-primary underline underline-offset-4"
//             >
//               Continue shopping
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";

import {
  useEffect,
  useState,
} from "react";

import Link from "next/link";

import {
  useParams,
  useRouter,
} from "next/navigation";

import {
  ChevronRight,
  LoaderCircle,
  PackageSearch,
  ShoppingBag,
} from "lucide-react";

import Button from "@/components/common/Button";

import QuantitySelector from "@/components/common/QuantitySelector";

import ProductGallery from "@/components/products/ProductGallery";

import ProductRating from "@/components/products/ProductRating";

import {
  formatPrice,
  type Product,
} from "@/lib/products";

import {
  fetchProductById,
} from "@/services/product.service";

export default function ProductDetailsPage() {
  const router = useRouter();

  const params = useParams<{ id: string }>();

  const productId = Number(params.id);

  const [product, setProduct] =
    useState<Product | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [quantity, setQuantity] =
    useState(1);

  const [isBuying, setIsBuying] =
    useState(false);

  // ==========================================
  // RETRIEVE INDIVIDUAL PRODUCT
  // ==========================================

  useEffect(() => {
    let isActive = true;

    const loadProduct = async () => {
      try {
        setLoading(true);

        setError("");

        setProduct(null);

        setQuantity(1);

        setIsBuying(false);

        if (
          !Number.isSafeInteger(productId) ||
          productId < 1
        ) {
          return;
        }

        const data =
          await fetchProductById(productId);

        if (isActive) {
          setProduct(data);
        }
      } catch (error) {
        if (isActive) {
          setError(
            error instanceof Error
              ? error.message
              : "Unable to load product."
          );
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    void loadProduct();

    return () => {
      isActive = false;
    };
  }, [productId]);

  // ==========================================
  // BUY NOW
  // ==========================================

  const handleBuyNow = () => {
    if (!product || isBuying) {
      return;
    }

    setIsBuying(true);

    const params = new URLSearchParams({
      productId: String(product.id),
      quantity: String(quantity),
    });

    router.push(
      `/checkout?${params.toString()}`
    );
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <LoaderCircle
          size={45}
          className="animate-spin text-primary"
        />
      </div>
    );
  }

  // ==========================================
  // PRODUCT NOT FOUND
  // ==========================================

  if (error || !product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-5 text-center">
        <PackageSearch
          size={60}
          className="text-primary"
        />

        <h1 className="font-heading text-4xl font-bold">
          {error || "Product not found"}
        </h1>

        <Link
          href="/products"
          className="font-semibold text-primary underline"
        >
          Back to products
        </Link>
      </div>
    );
  }

  // ==========================================
  // PRODUCT DETAILS UI
  // ==========================================

  return (
    <div className="animate-fade-up mx-auto w-full max-w-[1600px] px-5 py-7 md:px-10 md:py-9">

      {/* Breadcrumb */}

      <nav className="mb-7 flex items-center gap-3 text-lg">
        <Link
          href="/products"
          className="font-medium text-primary"
        >
          Products
        </Link>

        <ChevronRight size={18} />

        <span>{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 xl:gap-16">

        {/* Product Gallery */}

        <ProductGallery
          key={product.id}
          images={
            product.images.length > 0
              ? product.images
              : [product.image]
          }
          productName={product.name}
        />

        {/* Product Information */}

        <div className="flex flex-col">

          <h1 className="font-heading text-4xl font-bold tracking-tight sm:text-5xl xl:text-6xl">
            {product.name}
          </h1>

          <div className="mt-6">
            <ProductRating
              rating={product.rating}
              reviews={product.reviews}
            />
          </div>

          <p className="mt-7 font-heading text-4xl font-bold md:text-5xl">
            {formatPrice(product.price)}
          </p>

          <p className="mt-6 text-lg leading-relaxed md:text-xl xl:text-2xl">
            {product.description}
          </p>

          {/* Quantity */}

          <div className="mt-8">

            <p className="mb-4 text-xl font-semibold">
              Quantity
            </p>

            <QuantitySelector
              quantity={quantity}
              onIncrease={() =>
                setQuantity(
                  (previous) =>
                    Math.min(99, previous + 1)
                )
              }
              onDecrease={() =>
                setQuantity(
                  (previous) =>
                    Math.max(1, previous - 1)
                )
              }
            />

          </div>

          {/* Total Amount */}

          {quantity > 1 && (
            <p className="mt-5 text-xl font-semibold text-primary">
              Total amount{" "}
              {formatPrice(
                product.price * quantity
              )}
            </p>
          )}

          {/* Buy Now Button */}

          <div className="mt-10">

            <Button
              fullWidth
              loading={isBuying}
              disabled={isBuying}
              onClick={handleBuyNow}
              className="min-h-16 text-xl!"
            >
              {isBuying ? (
                "Opening checkout..."
              ) : (
                <>
                  <ShoppingBag size={24} />
                  Buy now
                </>
              )}
            </Button>

          </div>

          {/* Continue Shopping */}

          <div className="mt-7 flex justify-center">
            <Link
              href="/products"
              className="text-lg font-semibold text-primary underline underline-offset-4"
            >
              Continue shopping
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}