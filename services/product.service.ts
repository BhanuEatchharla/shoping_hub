import { createClient } from "@/lib/supabase/client";

import type { Product } from "@/lib/products";

const PRODUCT_COLUMNS = `
  id,
  name,
  price,
  image,
  images,
  description,
  rating,
  reviews
`;

// Retrieve all active products

export const getProducts =
  async (): Promise<Product[]> => {
    const supabase = createClient();

    const { data, error } = await supabase
      .from("products")
      .select(PRODUCT_COLUMNS)
      .eq("is_active", true)
      .order("id", {
        ascending: true,
      });

    if (error) {
      console.error(
        "Fetch products error:",
        error.message
      );

      throw new Error(
        "Unable to retrieve products."
      );
    }

    return (data ?? []).map((product) => ({
      id: product.id,

      name: product.name,

      price: Number(product.price),

      image: product.image,

      images: product.images,

      description: product.description,

      rating: Number(product.rating),

      reviews: product.reviews,
    }));
  };

// Retrieve one product by ID

export const fetchProductById = async (
  id: number
): Promise<Product | null> => {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error) {
    console.error(
      "Fetch product error:",
      error.message
    );

    throw new Error(
      "Unable to retrieve product details."
    );
  }

  if (!data) {
    return null;
  }

  return {
    id: data.id,

    name: data.name,

    price: Number(data.price),

    image: data.image,

    images: data.images,

    description: data.description,

    rating: Number(data.rating),

    reviews: data.reviews,
  };
};