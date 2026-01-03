'use client';
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function HeaderItems() {
  const { cart } = useCart();

  return (
    <Link href="/cart" className="flex items-center space-x-1 group relative">
      <div className="relative">
        <span className="text-3xl">🛒</span>
        <span className="absolute -top-1 -right-2 bg-yellow-400 text-slate-900 text-xs font-bold px-1.5 py-0.5 rounded-full shadow-sm group-hover:scale-110 transition-transform">
          {cart.length}
        </span>
      </div>
      <span className="hidden sm:block font-bold self-end text-sm">Cart</span>
    </Link>
  );
}
