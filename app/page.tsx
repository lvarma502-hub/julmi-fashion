import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <div className="space-y-12 py-6 md:py-10">
      <section className="rounded-3xl bg-neutral-100 p-8 md:p-14">
        <div className="max-w-2xl">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight uppercase">
            Move with <span className="text-neutral-500">Julmi</span>
          </h1>
          <p className="mt-4 text-neutral-600">
            Minimal performance gear for training, running and beyond.
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/products" className="bg-black text-white px-5 py-3 rounded-xl font-medium">
              Shop Now
            </Link>
            <Link href="/sale" className="px-5 py-3 rounded-xl border font-medium">
              Sale
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Trending Now</h2>
          <Link href="/products" className="text-sm underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
