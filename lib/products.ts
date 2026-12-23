export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  images: string[];
  description: string;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 1,

    name: "Arc Headphones",

    price: 4999,

    image: "/images/headphones.png",

    images: [
      "/images/arc.png",
      "/images/front.png",
      "/images/cushion.png",
      "/images/folded.png",
    ],

    description:
      "Immersive sound, soft ear cushions and up to 40 hours of battery life.",

    rating: 4.8,

    reviews: 324,
  },

  {
    id: 2,

    name: "Daily Tote",

    price: 2000,

    image: "/images/tote.png",

    images: [
      "/images/tote.png",
      "/images/tote-tall.png",
    ],

    description:
      "A spacious everyday tote with a premium leather finish, comfortable shoulder straps and room for all your daily essentials.",

    rating: 4.7,

    reviews: 182,
  },

  {
    id: 3,

    name: "Loop Bottle",

    price: 999,

    image: "/images/bottle.png",

    images: [
      "/images/bottle.png",
      "/images/bottle-tall.png",
    ],

    description:
      "A reusable insulated bottle with a convenient carry loop, a matte finish and a lightweight everyday design.",

    rating: 4.6,

    reviews: 96,
  },

  {
    id: 4,

    name: "Field Watch",

    price: 3499,

    image: "/images/watch.png",

    images: [
      "/images/watch.png",
      "/images/watch-tall.png",
    ],

    description:
      "A timeless wristwatch featuring a classic black dial, a stainless steel bracelet and a minimal everyday design.",

    rating: 4.9,

    reviews: 211,
  },
];

// Format Indian currency

export const formatPrice = (price: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0, 
  }).format(price);
};

// Get a single product using product ID

export const getProductById = (
  id: number
): Product | undefined => {
  return products.find(
    (product) => product.id === id
  );
};