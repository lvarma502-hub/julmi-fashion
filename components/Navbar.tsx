"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Search } from "lucide-react";
import { useCart } from "@/components/cart/CartProvider";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/products?category=Men", label: "Men" },
  { href: "/products?category=Women", label: "Women" },
  { href: "/products?category=Kids", label: "Kids" },
  { href: "/products", label: "All" },
  { href: "/sale", label: "Sale" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { count, open } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b bg-white/80 backdrop-blur">
      <div className="container flex items-center justify-between py-3">
        <div className="flex items-center gap-6">
          <Link href="/" className="font-extrabold tracking-tight text-xl uppercase">
            Julmi <span className="text-neutral-500">Fashion</span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm">
            {nav.map(n => (
              <Link key={n.href} href={n.href}
                className={cn("px-2 py-1 rounded hover:bg-neutral-100",
                  pathname === n.href && "bg-neutral-900 text-white")}>
                {n.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/search" className="p-2 rounded hover:bg-neutral-100" aria-label="Search">
            <Search size={20} />
          </Link>
          <button onClick={open} className="relative p-2 rounded hover:bg-neutral-100" aria-label="Cart">
            <ShoppingCart size={20} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 text-[10px] px-1.5 py-0.5 rounded-full bg-black text-white">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
