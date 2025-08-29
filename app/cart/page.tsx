"use client";

import { useCart } from "@/components/cart/CartProvider";

export default function CartPage() {
  const { items, total, remove, clear } = useCart();

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <div>Your cart is empty.</div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((it, i) => (
              <div key={i} className="flex items-center justify-between border rounded-xl p-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={it.image || "/images/shoe1-1.jpg"} alt={it.name} className="h-16 w-16 rounded-lg border object-cover" />
                  <div>
                    <div className="font-medium">{it.name}</div>
                    <div className="text-xs text-neutral-500">Size: {it.size || "-"}</div>
                    <div className="text-xs">Qty: {it.qty}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="font-semibold">₹{(it.qty * it.price).toLocaleString()}</div>
                  <button className="text-sm underline" onClick={() => remove(it.id, it.size)}>Remove</button>
                </div>
              </div>
            ))}
            <button onClick={clear} className="text-sm underline text-neutral-600">Clear Cart</button>
          </div>
          <div className="border rounded-2xl p-6 h-fit">
            <div className="flex items-center justify-between mb-2">
              <div className="text-sm">Subtotal</div>
              <div className="font-semibold">₹{total.toLocaleString()}</div>
            </div>
            <div className="text-xs text-neutral-500 mb-4">Taxes and shipping calculated at checkout.</div>
            <a href="/checkout" className="block w-full text-center bg-black text-white py-3 rounded-xl font-medium">
              Proceed to Checkout
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
