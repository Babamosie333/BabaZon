'use client';
import { useCart } from '@/lib/cart';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const { items, removeItem, updateQuantity, getTotal, itemCount } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen py-20 px-4">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse">🛒</div>
          <div className="text-2xl text-gray-600">Loading your cart...</div>
        </div>
      </div>
    );
  }

  if (itemCount() === 0) {
    return (
      <div className="min-h-screen py-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-8 flex items-center justify-center">
            <span className="text-6xl">🛒</span>
          </div>
          <h2 className="text-4xl font-black text-gray-800 mb-4">Your Cart is Empty</h2>
          <p className="text-xl text-gray-600 mb-8">Start adding awesome products!</p>
          <Link 
            href="/" 
            className="inline-block bg-amazon_blue text-white px-12 py-4 rounded-xl text-xl font-bold hover:bg-amazon_blue-light shadow-lg transition-all"
          >
            ← Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-4xl font-black text-gray-800">
            🛒 Shopping Cart
          </h1>
          <Link href="/" className="text-amazon_blue hover:underline font-semibold">
            ← Continue Shopping
          </Link>
        </div>
        
        {/* Cart Items */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Items List */}
          <div className="lg:col-span-2 space-y-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all border">
                <div className="flex items-start space-x-6">
                  <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-5xl">📱</span>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-xl mb-3 text-gray-800">{item.title}</h3>
                    <p className="text-3xl font-black text-amazon_blue mb-4">
                      ₹{item.price.toLocaleString()} <span className="text-sm text-gray-500 font-normal">each</span>
                    </p>
                    
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden shadow-sm">
                        <button 
                          onClick={() => {
                            if (item.quantity === 1) {
                              removeItem(item.id);
                            } else {
                              updateQuantity(item.id, item.quantity - 1);
                            }
                          }}
                          className="w-10 h-10 bg-white hover:bg-gray-200 transition-colors font-bold text-xl flex items-center justify-center"
                        >
                          −
                        </button>
                        <span className="w-16 text-center text-xl font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 bg-white hover:bg-gray-200 transition-colors font-bold text-xl flex items-center justify-center"
                        >
                          +
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-red-500 hover:text-red-700 font-semibold px-4 py-2 hover:bg-red-50 rounded-lg transition-all"
                      >
                        🗑️ Remove
                      </button>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Subtotal</p>
                    <p className="text-2xl font-black text-amazon_blue">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-6 text-gray-800">Order Summary</h3>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Items ({itemCount()}):</span>
                  <span className="font-semibold">₹{getTotal().toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Shipping:</span>
                  <span className="text-green-600 font-bold">FREE ✅</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Tax:</span>
                  <span className="font-semibold">Included</span>
                </div>
                <hr className="border-gray-300" />
                <div className="flex justify-between text-3xl font-black text-amazon_blue pt-2">
                  <span>Total:</span>
                  <span>₹{getTotal().toLocaleString()}</span>
                </div>
              </div>
              
              <button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 text-amazon_blue py-4 px-6 rounded-xl text-xl font-black shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-200 mb-4">
                Proceed to Checkout →
              </button>
              
              <div className="space-y-2 text-center text-sm text-gray-500">
                <p>✓ Secure checkout with Stripe</p>
                <p>✓ 30-day money-back guarantee</p>
                <p>✓ Free shipping on all orders</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
