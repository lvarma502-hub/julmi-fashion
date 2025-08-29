"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { products } from "@/data/products";
import { useCart } from "@/components/cart/CartProvider";
import { useState } from "react";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const product = products.find(p => p.slug === slug);
  const { add } = useCart();
  const [size, setSize] = useState<string | undefined>(undefined);

  if (!product) return <div className="py-10">Product not found.</div>;

  return (
    <div className="py-8 grid md:grid-cols-2 gap-10">
      <div>
        <div className="aspect-square w-full overflow-hidden rounded-2xl border bg-white">
          <Image src={product.images[0] || "/images/shoe1-1.jpg"} alt={product.name} width={1000} height={1000} className="h-full w-full object-cover" />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {product.images.map((src, i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden border">
              <Image src={src || "/images/shoe1-1.jpg"} alt={`${product.name} ${i+1}`} width={300} height={300} className="h-full w-full object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <div className="text-sm text-neutral-500">{product.category}</div>
        <h1 className="text-2xl md:text-3xl font-bold">{product.name}</h1>
        <div className="mt-2 text-xl font-semibold">₹{product.price.toLocaleString()}</div>
        <p className="mt-4 text-neutral-700">{product.description}</p>

        {product.sizes && (
          <div className="mt-6">
            <div className="text-sm font-medium mb-2">Select Size</div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 rounded-xl border ${size === s ? "bg-black text-white" : "hover:bg-neutral-100"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button
            onClick={() => add(product, { size })}
            className="bg-black text-white px-6 py-3 rounded-xl font-medium">
            Add to Cart
          </button>
          <a href="/cart" className="px-6 py-3 rounded-xl border font-medium">Go to Cart</a>
        </div>
      </div>
    </div>
  );
}
