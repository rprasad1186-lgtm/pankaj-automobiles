'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Package,
  ArrowRight,
  Truck,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 49;

export default function CartPage() {
  const [mounted, setMounted] = useState(false);
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
  } = useCart();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-48 bg-gray-200 rounded-lg animate-pulse mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-32 animate-pulse"
                />
              ))}
            </div>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-72 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const itemCount = getCartCount();
  const qualifiesForFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee = qualifiesForFreeDelivery ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;
  const amountRemainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const freeDeliveryProgress = Math.min(
    100,
    Math.round((subtotal / FREE_DELIVERY_THRESHOLD) * 100)
  );

  const handleRemove = (item) => {
    removeFromCart(item.id);
    toast.success(`Removed "${item.name}" from cart`);
  };

  const handleClearCart = () => {
    clearCart();
    toast.success('Cart cleared');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10 text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-indigo-50 flex items-center justify-center">
            <ShoppingCart className="w-10 h-10 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h1>
          <p className="text-gray-600 mb-8">
            Looks like you haven&apos;t added anything to your cart yet. Explore
            our daily essentials and genuine automobile products!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products/daily"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Shop Daily Products
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/automobiles/products"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-500 text-white font-semibold hover:bg-amber-600 transition-colors shadow-sm"
            >
              Shop Auto Products
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Shopping Cart
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>
          <button
            type="button"
            onClick={handleClearCart}
            className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Clear Cart
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const lineTotal = (item.price || 0) * item.quantity;
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6"
                >
                  {/* Product Image or Placeholder */}
                  <Link
                    href={`/products/${item.id}`}
                    className="w-24 h-24 rounded-xl overflow-hidden shrink-0 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center"
                  >
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <Package className="w-10 h-10 text-white/90" />
                    )}
                  </Link>

                  {/* Product Details */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.id}`}
                      className="text-base sm:text-lg font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2"
                    >
                      {item.name}
                    </Link>
                    {item.category && (
                      <p className="text-xs font-medium text-gray-500 uppercase tracking-wide mt-1">
                        {item.category}
                      </p>
                    )}
                    <p className="text-sm text-gray-600 mt-1.5">
                      Unit Price:{' '}
                      <span className="font-semibold text-gray-900">
                        ₹{(item.price || 0).toLocaleString('en-IN')}
                      </span>
                    </p>
                  </div>

                  {/* Quantity & Line Subtotal */}
                  <div className="w-full sm:w-auto flex items-center justify-between sm:justify-end gap-4 sm:gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
                    {/* Quantity Controls */}
                    <div className="inline-flex items-center border border-gray-200 rounded-xl bg-gray-50">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity of ${item.name}`}
                        className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-white rounded-l-xl transition-colors cursor-pointer"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-3.5 py-1 text-sm font-semibold text-gray-900 min-w-[2.25rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase quantity of ${item.name}`}
                        className="p-2 text-gray-600 hover:text-indigo-600 hover:bg-white rounded-r-xl transition-colors cursor-pointer"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Line Subtotal */}
                    <div className="text-right min-w-[5rem]">
                      <p className="text-base font-bold text-gray-900">
                        ₹{lineTotal.toLocaleString('en-IN')}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      type="button"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:sticky lg:top-24 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-5">
              Order Summary
            </h2>

            {/* Free Delivery Progress Hint */}
            {!qualifiesForFreeDelivery ? (
              <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200/70">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-800 mb-2">
                  <Truck className="w-4 h-4 shrink-0 text-amber-600" />
                  <span>
                    Add{' '}
                    <span className="font-bold">
                      ₹{amountRemainingForFree.toLocaleString('en-IN')}
                    </span>{' '}
                    more for <span className="font-bold">FREE delivery</span>!
                  </span>
                </div>
                <div className="w-full h-1.5 bg-amber-200/70 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-500 rounded-full transition-all duration-300"
                    style={{ width: `${freeDeliveryProgress}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200/70 flex items-center gap-2 text-xs font-medium text-emerald-800">
                <Sparkles className="w-4 h-4 shrink-0 text-emerald-600" />
                <span>You&apos;ve unlocked FREE delivery on this order!</span>
              </div>
            )}

            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between text-gray-600">
                <span>Subtotal ({itemCount} items)</span>
                <span className="font-medium text-gray-900">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Delivery Fee</span>
                {qualifiesForFreeDelivery ? (
                  <span className="font-semibold text-emerald-600">Free</span>
                ) : (
                  <span className="font-medium text-gray-900">
                    ₹{deliveryFee}
                  </span>
                )}
              </div>

              <div className="border-t border-gray-100 pt-3 mt-3 flex items-center justify-between">
                <span className="text-base font-bold text-gray-900">
                  Grand Total
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Proceed to Checkout →
            </Link>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Genuine products &amp; secure checkout</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
