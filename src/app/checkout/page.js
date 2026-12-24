'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  ShoppingCart,
  MapPin,
  CreditCard,
  Banknote,
  Smartphone,
  Loader2,
  ArrowRight,
  Lock,
  User,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';

const FREE_DELIVERY_THRESHOLD = 499;
const DELIVERY_FEE = 49;

export default function CheckoutPage() {
  const [mounted, setMounted] = useState(false);
  const { cartItems, clearCart, getCartTotal, getCartCount } = useCart();

  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    streetAddress: '',
    city: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-44 bg-gray-200 rounded-lg animate-pulse mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 h-96 animate-pulse" />
            <div className="bg-white rounded-2xl p-6 h-80 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  // Order Confirmation View
  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-gray-50 py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 p-8 sm:p-10">
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-5 rounded-full bg-emerald-50 flex items-center justify-center">
              <CheckCircle2 className="w-11 h-11 text-emerald-600" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Order Placed Successfully!
            </h1>
            <p className="text-gray-600 mt-2">
              Thank you for shopping with{' '}
              <span className="font-semibold text-gray-900">
                Pankaj Automobiles
              </span>
              . Your order has been received and is being processed.
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-5 mb-6 space-y-3 text-sm border border-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-gray-500">Order ID</span>
              <span className="font-mono font-semibold text-indigo-600">
                {orderPlaced._id}
              </span>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-gray-500">Customer Name</span>
              <span className="font-medium text-gray-900">
                {orderPlaced.customerName}
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
              <span className="text-gray-500 shrink-0">Shipping Address</span>
              <span className="font-medium text-gray-900 sm:text-right">
                {orderPlaced.address}
              </span>
            </div>
          </div>

          {/* Itemized Summary */}
          <div className="mb-6">
            <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-3">
              Order Summary
            </h2>
            <div className="divide-y divide-gray-100 border border-gray-100 rounded-xl overflow-hidden">
              {(orderPlaced.items || []).map((item, idx) => (
                <div
                  key={item._id || item.productId || idx}
                  className="flex items-center justify-between px-4 py-3 text-sm bg-white"
                >
                  <div>
                    <p className="font-medium text-gray-900">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      Qty: {item.quantity} × ₹
                      {(item.price || 0).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="font-semibold text-gray-900">
                    ₹
                    {((item.price || 0) * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
              <div className="flex items-center justify-between px-4 py-3.5 bg-indigo-50/60">
                <span className="font-bold text-gray-900">
                  Total Payable ({paymentMethod === 'upi' ? 'UPI on Delivery' : 'COD'})
                </span>
                <span className="text-lg font-bold text-indigo-600">
                  ₹{(orderPlaced.totalAmount || 0).toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/products/daily"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
            >
              Continue Shopping
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gray-100 text-gray-800 font-semibold hover:bg-gray-200 transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart View
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-indigo-50 flex items-center justify-center">
            <ShoppingCart className="w-8 h-8 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Your cart is empty
          </h1>
          <p className="text-gray-600 mb-6">
            Add some items to your cart before proceeding to checkout.
          </p>
          <Link
            href="/products/daily"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition-colors"
          >
            Browse Daily Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = getCartTotal();
  const itemCount = getCartCount();
  const deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const grandTotal = subtotal + deliveryFee;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    if (!formData.customerName.trim()) {
      nextErrors.customerName = 'Full name is required';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address';
    }
    const cleanPhone = formData.phone.replace(/\D/g, '');
    if (!cleanPhone) {
      nextErrors.phone = 'Phone number is required';
    } else if (cleanPhone.length < 10 || cleanPhone.length > 12) {
      nextErrors.phone = 'Enter a valid 10-digit phone number';
    }
    if (!formData.streetAddress.trim()) {
      nextErrors.streetAddress = 'Street address is required';
    }
    if (!formData.city.trim()) {
      nextErrors.city = 'City is required';
    }
    if (!formData.pincode.trim()) {
      nextErrors.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      nextErrors.pincode = 'Enter a valid 6-digit pincode';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error('Please fix the highlighted fields');
      return;
    }

    setSubmitting(true);
    try {
      const address = `${formData.streetAddress.trim()}, ${formData.city.trim()} - ${formData.pincode.trim()}`;
      const items = cartItems.map((item) => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          customerName: formData.customerName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          address,
          items,
          totalAmount: grandTotal,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to place order');
      }

      const createdOrder = data.order || data;
      clearCart();
      toast.success('Order placed successfully!');
      setOrderPlaced(createdOrder);
    } catch (err) {
      console.error('Checkout error:', err);
      toast.error(err.message || 'Could not place your order. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Checkout
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Complete your shipping details and confirm your order
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start"
        >
          {/* Left Column: Shipping & Payment */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer & Shipping Form */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2.5 mb-6">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                  <User className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">
                  Shipping &amp; Delivery Details
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="customerName"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="customerName"
                    name="customerName"
                    type="text"
                    value={formData.customerName}
                    onChange={handleChange}
                    placeholder="e.g. Rahul Sharma"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.customerName
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.customerName && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="rahul@example.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.email
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-xs text-red-600 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="9876543210"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.phone
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="streetAddress"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      Street Address
                    </span>
                  </label>
                  <input
                    id="streetAddress"
                    name="streetAddress"
                    type="text"
                    value={formData.streetAddress}
                    onChange={handleChange}
                    placeholder="House/Flat No., Street, Landmark"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.streetAddress
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.streetAddress && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.streetAddress}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    City
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="e.g. Jaipur"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.city
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.city && (
                    <p className="text-xs text-red-600 mt-1">{errors.city}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pincode"
                    className="block text-sm font-medium text-gray-700 mb-1.5"
                  >
                    Pincode
                  </label>
                  <input
                    id="pincode"
                    name="pincode"
                    type="text"
                    maxLength={6}
                    value={formData.pincode}
                    onChange={handleChange}
                    placeholder="302001"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                      errors.pincode
                        ? 'border-red-400 bg-red-50/40'
                        : 'border-gray-200'
                    }`}
                  />
                  {errors.pincode && (
                    <p className="text-xs text-red-600 mt-1">
                      {errors.pincode}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2.5 mb-5">
                <div className="p-2 rounded-lg bg-indigo-50 text-indigo-600">
                  <CreditCard className="w-5 h-5" />
                </div>
                <h2 className="text-lg font-bold text-gray-900">
                  Payment Method
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label
                  className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'cod'
                      ? 'border-indigo-600 bg-indigo-50/50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1 accent-indigo-600"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-gray-900 text-sm">
                      <Banknote className="w-4 h-4 text-emerald-600" />
                      Cash on Delivery (COD)
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Pay with cash when your order arrives at your doorstep.
                    </p>
                  </div>
                </label>

                <label
                  className={`flex items-start gap-3.5 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    paymentMethod === 'upi'
                      ? 'border-indigo-600 bg-indigo-50/50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                    className="mt-1 accent-indigo-600"
                  />
                  <div>
                    <div className="flex items-center gap-2 font-semibold text-gray-900 text-sm">
                      <Smartphone className="w-4 h-4 text-indigo-600" />
                      Pay via UPI on Delivery
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Scan QR or pay via GPay, PhonePe, or Paytm at delivery.
                    </p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:sticky lg:top-24 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Order Summary ({itemCount} {itemCount === 1 ? 'item' : 'items'})
            </h2>

            <div className="max-h-72 overflow-y-auto divide-y divide-gray-100 mb-4 pr-1">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="py-3 flex items-start justify-between gap-3 text-sm"
                >
                  <div className="min-w-0">
                    <p className="font-medium text-gray-900 line-clamp-1">
                      {item.name}
                    </p>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Qty: {item.quantity} × ₹
                      {(item.price || 0).toLocaleString('en-IN')}
                    </p>
                  </div>
                  <span className="font-semibold text-gray-900 shrink-0">
                    ₹
                    {((item.price || 0) * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-gray-600">
                <span>Subtotal</span>
                <span className="font-medium text-gray-900">
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-600">
                <span>Delivery Fee</span>
                {deliveryFee === 0 ? (
                  <span className="font-semibold text-emerald-600">Free</span>
                ) : (
                  <span className="font-medium text-gray-900">
                    ₹{deliveryFee}
                  </span>
                )}
              </div>
              <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                <span className="text-base font-bold text-gray-900">
                  Grand Total
                </span>
                <span className="text-xl font-bold text-indigo-600">
                  ₹{grandTotal.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  Place Order
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-gray-500">
              <Lock className="w-3.5 h-3.5 text-gray-400" />
              <span>Your information is safe &amp; encrypted</span>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
