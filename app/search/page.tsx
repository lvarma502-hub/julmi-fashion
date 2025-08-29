"use client";
import { useMemo, useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function SearchPage() {
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    const term = q.toLowerCase();
    return products.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term) ||
      p.slug.toLowerCase().includes(term)
    );
  }, [q]);

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-4">Search</h1>
      <input
        value={q}
        onChange={e => setQ(e.target.value)}
        placeholder="Search products, categories…"
        className="w-full border rounded-xl px-4 py-3 mb-6"
      />
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
