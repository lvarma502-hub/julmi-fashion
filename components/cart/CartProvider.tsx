"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "@/data/products";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image: string;
  size?: string;
  qty: number;
  slug: string;
};

type CartContextValue = {
  items: CartItem[];
  count: number;
  total: number;
  add: (product: Product, opts?: { size?: string; qty?: number }) => void;
  remove: (id: string, size?: string) => void;
  clear: () => void;
  open: () => void;
  close: () => void;
  isOpen: boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("cart:v1");
    if (raw) setItems(JSON.parse(raw));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart:v1", JSON.stringify(items));
  }, [items]);

  const count = items.reduce((acc, it) => acc + it.qty, 0);
  const total = items.reduce((acc, it) => acc + it.qty * it.price, 0);

  const api: CartContextValue = useMemo(() => ({
    items, count, total,
    add(product, opts) {
      const size = opts?.size;
      const qty = opts?.qty ?? 1;
      setItems(prev => {
        const idx = prev.findIndex(p => p.id === product.id && p.size === size);
        if (idx >= 0) {
          const clone = [...prev];
          clone[idx] = { ...clone[idx], qty: clone[idx].qty + qty };
          return clone;
        }
        return [...prev, {
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0] || "",
          size,
          qty,
          slug: product.slug
        }];
      });
      setIsOpen(true);
    },
    remove(id, size) {
      setItems(prev => prev.filter(p => !(p.id === id && p.size === size)));
    },
    clear() { setItems([]); },
    open() { setIsOpen(true); },
    close() { setIsOpen(false); },
    isOpen
  }), [items, count, total, isOpen]);

  return (
    <CartContext.Provider value={api}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50" onClick={() => setIsOpen(false)}>
          <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl p-6 overflow-y-auto"
               onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <div className="text-lg font-semibold">Your Cart</div>
              <button onClick={() => setIsOpen(false)} className="text-sm underline">Close</button>
            </div>
            {items.length === 0 ? (
              <div className="text-sm text-neutral-500">Your cart is empty.</div>
            ) : (
              <div className="space-y-4">
                {items.map((it, i) => (
                  <div key={i} className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={it.image || "/images/shoe1-1.jpg"} alt={it.name} className="h-16 w-16 rounded-lg border object-cover" />
                    <div className="flex-1">
                      <div className="font-medium text-sm">{it.name}</div>
                      <div className="text-xs text-neutral-500">Size: {it.size || "-"}</div>
                      <div className="text-xs">Qty: {it.qty}</div>
                    </div>
                    <div className="text-sm font-semibold">₹{(it.qty * it.price).toLocaleString()}</div>
                    <button onClick={() => api.remove(it.id, it.size)} className="text-xs underline ml-2">Remove</button>
                  </div>
                ))}
                <div className="border-t pt-4 flex items-center justify-between">
                  <div className="text-sm">Subtotal</div>
                  <div className="font-semibold">₹{total.toLocaleString()}</div>
                </div>
                <a href="/checkout" className="block text-center w-full bg-black text-white py-3 rounded-xl font-medium">
                  Checkout
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
