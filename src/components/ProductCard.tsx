'use client';
import { useCart } from "@/context/CartContext";

export default function ProductCard({ item }: { item: any }) {
  const { addToCart } = useCart();

  // Safety check: if item is missing, don't crash the page
  if (!item) return null;

  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-2xl transition-all border border-gray-100 flex flex-col group h-full">
      {/* Image Section */}
      <div className="relative h-52 w-full mb-4 overflow-hidden rounded-xl bg-gray-50">
        <img src={item.image || "https://via.placeholder.com/150"} alt={item.title} className="object-contain h-full w-full group-hover:scale-105 transition-transform duration-300 p-4" />
      </div>

      {/* Product Details */}
      <div className="flex flex-col flex-1">
        <h3 className="font-semibold text-lg line-clamp-2 mb-2 text-gray-800 h-14">
          {item.title || "Untitled Product"}
        </h3>
        
        <div className="flex items-center mb-3">
          {/* Note: item.price is from FakeStoreAPI. We use toLocaleString for clean numbers */}
          <span className="text-2xl font-black text-slate-900">
            ${item.price?.toLocaleString() || "0.00"}
          </span>
        </div>

        {/* Rating Section */}
        <div className="flex items-center mb-4">
          <span className="text-yellow-500 text-sm">
            {"★".repeat(Math.round(item.rating?.rate || 0))}
            {"☆".repeat(5 - Math.round(item.rating?.rate || 0))}
          </span>
          <span className="text-gray-400 text-xs ml-2">({item.rating?.count || 0})</span>
        </div>

        {/* Add to Cart Button */}
        <button 
          onClick={() => addToCart(item)}
          className="mt-auto w-full bg-yellow-400 hover:bg-yellow-500 text-slate-900 py-2.5 rounded-lg font-bold text-sm shadow-md active:scale-95 transition-all"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
