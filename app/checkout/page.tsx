"use client";

import { useCart } from "@/components/cart/CartProvider";
import { useState } from "react";

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const [loading, setLoading] = useState(false);

  const handlePay = async () => {
    setLoading(true);
    // Placeholder: integrate Razorpay/Stripe here.
    // After successful payment:
    setTimeout(() => {
      alert("Payment success (demo). Order placed!");
      clear();
      window.location.href = "/";
    }, 1200);
  };

  return (
    <div className="py-8 grid md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-6">
        <h1 className="text-2xl font-bold">Checkout</h1>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="font-semibold">Contact</div>
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Email" />
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Phone" />
          </div>
          <div className="space-y-3">
            <div className="font-semibold">Shipping Address</div>
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Full Name" />
            <input className="w-full border rounded-xl px-4 py-3" placeholder="Address" />
            <div className="grid grid-cols-2 gap-3">
              <input className="w-full border rounded-xl px-4 py-3" placeholder="City" />
              <input className="w-full border rounded-xl px-4 py-3" placeholder="Pincode" />
            </div>
          </div>
        </div>
      </div>
      <div className="border rounded-2xl p-6 h-fit">
        <div className="font-semibold mb-4">Order Summary</div>
        <div className="space-y-2 text-sm">
          {items.map((it, i) => (
            <div key={i} className="flex items-center justify-between">
              <div>{it.name} × {it.qty}</div>
              <div>₹{(it.qty * it.price).toLocaleString()}</div>
            </div>
          ))}
        </div>
        <div className="border-t my-4"></div>
        <div className="flex items-center justify-between">
          <div>Total</div>
          <div className="text-lg font-bold">₹{total.toLocaleString()}</div>
        </div>
        <button
          onClick={handlePay}
          disabled={loading || items.length === 0}
          className="mt-6 w-full bg-black text-white py-3 rounded-xl font-medium disabled:opacity-50">
          {loading ? "Processing..." : "Pay Now (Demo)"}
        </button>
        <div className="text-xs text-neutral-500 mt-2">Integrate Razorpay/Stripe for real payments.</div>
      </div>
    </div>
  );
}
