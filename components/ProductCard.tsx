import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="aspect-square w-full overflow-hidden rounded-2xl border bg-white">
        <Image
          src={product.images[0] || "/images/shoe1-1.jpg"}
          alt={product.name}
          width={800}
          height={800}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          priority
        />
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div>
          <div className="text-sm text-neutral-500">{product.category}</div>
          <div className="font-medium">{product.name}</div>
        </div>
        <div className="font-semibold">₹{product.price.toLocaleString()}</div>
      </div>
    </Link>
  );
}
