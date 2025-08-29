export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  images: string[];
  colors?: string[];
  sizes?: string[];
  category?: string;
  description?: string;
  badge?: "new" | "trending" | "sale";
};

export const products: Product[] = [
  {
    id: "p1",
    slug: "ultra-runner-black",
    name: "Ultra Runner Shoes - Black",
    price: 5999,
    images: ["/images/shoe1-1.jpg", "/images/shoe1-2.jpg"],
    colors: ["Black", "White"],
    sizes: ["6","7","8","9","10","11"],
    category: "Men",
    description: "Lightweight everyday runners with responsive cushioning.",
    badge: "trending"
  },
  {
    id: "p2",
    slug: "street-hoodie-white",
    name: "Street Hoodie - White",
    price: 2999,
    images: ["/images/hoodie1-1.jpg","/images/hoodie1-2.jpg"],
    colors: ["White","Black"],
    sizes: ["S","M","L","XL"],
    category: "Unisex",
    description: "Minimal hoodie in heavyweight fleece for all-day comfort.",
    badge: "new"
  },
  {
    id: "p3",
    slug: "pro-tracks-pants",
    name: "Pro Tracks Pants",
    price: 2499,
    images: ["/images/pants1-1.jpg"],
    colors: ["Black"],
    sizes: ["S","M","L","XL"],
    category: "Men",
    description: "Athletic fit track pants built for movement.",
    badge: "sale"
  }
];
