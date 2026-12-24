'use client';

import Link from 'next/link';
import {
  ShoppingBag,
  Car,
  Wrench,
  Package,
  Users,
  Shield,
  Umbrella,
  Gamepad2,
  Smartphone,
  Glasses,
  Droplets,
  Bike,
  Star,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Send,
  Quote,
  Heart,
  Sparkles,
} from 'lucide-react';
import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import ProductCard from '@/components/products/ProductCard';

/* ───────────────────────── sample data ───────────────────────── */

const featuredProducts = [
  {
    id: 1,
    name: 'LED Umbrella',
    price: 349,
    originalPrice: 599,
    rating: 4,
    icon: Umbrella,
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 2,
    name: 'RC Racing Car Toy',
    price: 899,
    originalPrice: 1499,
    rating: 5,
    icon: Gamepad2,
    color: 'from-red-500 to-orange-400',
  },
  {
    id: 3,
    name: 'Car Phone Mount',
    price: 299,
    originalPrice: 499,
    rating: 4,
    icon: Smartphone,
    color: 'from-indigo-500 to-purple-400',
  },
  {
    id: 4,
    name: 'Trendy Sunglasses',
    price: 199,
    originalPrice: 399,
    rating: 5,
    icon: Glasses,
    color: 'from-amber-500 to-yellow-400',
  },
];

const services = [
  {
    title: 'Car Washing',
    icon: Droplets,
    description:
      'Professional car washing with premium products. Interior & exterior cleaning, waxing, and detailing.',
    price: '₹299',
  },
  {
    title: 'Car Repair',
    icon: Wrench,
    description:
      'Expert car repair services. Engine diagnostics, brake service, oil change, and general maintenance.',
    price: '₹499',
  },
  {
    title: 'Two-Wheeler Service',
    icon: Bike,
    description:
      'Complete two-wheeler servicing. Oil change, brake adjustment, chain cleaning, and full inspection.',
    price: '₹199',
  },
];

const testimonials = [
  {
    name: 'Rahul Sharma',
    text: 'Amazing range of products at great prices! The RC car I bought for my son was of excellent quality. Will definitely shop again.',
    rating: 5,
  },
  {
    name: 'Priya Patel',
    text: 'Got my car serviced here and the experience was fantastic. Professional staff and reasonable pricing. Highly recommended!',
    rating: 5,
  },
  {
    name: 'Amit Verma',
    text: 'One-stop shop for everything. From daily essentials to automobile needs, Pankaj Automobiles has it all. Great customer service!',
    rating: 4,
  },
];

const whyUsFeatures = [
  'Quality Products',
  'Expert Technicians',
  'Affordable Prices',
  'Wide Range',
  'Customer Satisfaction',
  'Quick Service',
];

/* ───────────────────────── helpers ───────────────────────── */

function Stars({ count }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < count ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   HOME PAGE
   ═══════════════════════════════════════════════════════════════ */

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [liveFeatured, setLiveFeatured] = useState([]);
  const [loadingFeatured, setLoadingFeatured] = useState(true);

  useEffect(() => {
    fetch('/api/products?featured=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && Array.isArray(data.products)) {
          setLiveFeatured(data.products.slice(0, 4));
        }
      })
      .catch(() => {})
      .finally(() => setLoadingFeatured(false));
  }, []);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    toast.success('Subscribed to Pankaj Automobiles updates!');
    setEmail('');
  };

  return (
    <>
      {/* ─── HERO ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white">
        {/* decorative blobs */}
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-purple-500/20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-400/10 blur-2xl" />

        {/* floating shapes */}
        <div className="absolute top-20 right-[15%] hidden lg:block">
          <div className="h-20 w-20 rotate-12 rounded-2xl border-2 border-white/20 backdrop-blur-sm" />
        </div>
        <div className="absolute bottom-20 left-[10%] hidden lg:block">
          <div className="h-14 w-14 -rotate-12 rounded-full border-2 border-white/20 backdrop-blur-sm" />
        </div>
        <div className="absolute top-32 left-[20%] hidden lg:block">
          <div className="h-10 w-10 rotate-45 border-2 border-white/10" />
        </div>

        <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center px-4 py-28 text-center sm:px-6 lg:py-40">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
            <Sparkles size={16} /> Your Trusted Local Store
          </span>

          <h1 className="max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Welcome to{' '}
            <span className="bg-gradient-to-r from-amber-300 to-yellow-400 bg-clip-text text-transparent">
              Pankaj Automobiles
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg text-indigo-100 sm:text-xl">
            Your One-Stop Destination for Daily Essentials &amp; Automobile Solutions
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="/products/daily"
              className="inline-flex items-center gap-2 rounded-xl bg-white px-8 py-3.5 font-semibold text-indigo-700 shadow-lg transition hover:scale-105 hover:shadow-xl"
            >
              <ShoppingBag size={20} /> Shop Products
            </Link>
            <Link
              href="/automobiles"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 bg-white/10 px-8 py-3.5 font-semibold text-white backdrop-blur-sm transition hover:scale-105 hover:bg-white/20"
            >
              <Car size={20} /> Explore Services
            </Link>
          </div>

          {/* icon trio */}
          <div className="mt-16 flex gap-10 text-indigo-200">
            <ShoppingBag size={32} className="animate-bounce" style={{ animationDelay: '0s' }} />
            <Wrench size={32} className="animate-bounce" style={{ animationDelay: '0.2s' }} />
            <Car size={32} className="animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="bg-gray-100">
        <div className="mx-auto -mt-10 max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: Package, label: '500+ Products', sub: 'Wide Selection' },
              { icon: Wrench, label: 'Expert Services', sub: 'Skilled Technicians' },
              { icon: Users, label: 'Happy Customers', sub: '1000+ Served' },
              { icon: Shield, label: 'Quality Assured', sub: '100% Genuine' },
            ].map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex flex-col items-center rounded-2xl bg-white px-4 py-8 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <Icon size={26} />
                </div>
                <h3 className="text-lg font-bold text-gray-800">{label}</h3>
                <p className="text-sm text-gray-500">{sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CATEGORIES — What We Offer ─── */}
      <section className="bg-gray-100 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">What We Offer</h2>
            <p className="mt-3 text-gray-500">
              Everything you need under one roof – from everyday products to premium automobile services.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {/* Daily Use */}
            <Link
              href="/products/daily"
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 to-indigo-800 p-10 text-white shadow-xl transition hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <div className="relative z-10">
                <div className="mb-4 flex gap-3">
                  <Umbrella size={28} />
                  <Gamepad2 size={28} />
                  <TrendingUp size={28} />
                </div>
                <h3 className="text-2xl font-bold">Daily Use Products</h3>
                <p className="mt-2 text-indigo-200">
                  Discover a wide range of daily essentials – toys, umbrellas, accessories, gadgets, and much more at unbeatable prices.
                </p>
                <span className="mt-6 inline-flex items-center gap-1 font-semibold transition group-hover:gap-2">
                  Browse Products <ArrowRight size={18} />
                </span>
              </div>
            </Link>

            {/* Automobile */}
            <Link
              href="/automobiles"
              className="group relative overflow-hidden rounded-3xl bg-gradient-to-br from-amber-500 to-orange-600 p-10 text-white shadow-xl transition hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10" />
              <div className="relative z-10">
                <div className="mb-4 flex gap-3">
                  <Car size={28} />
                  <Wrench size={28} />
                </div>
                <h3 className="text-2xl font-bold">Automobile Solutions</h3>
                <p className="mt-2 text-amber-100">
                  Professional car washing, expert repairs, and two-wheeler services. Keep your vehicle in top shape with our skilled team.
                </p>
                <span className="mt-6 inline-flex items-center gap-1 font-semibold transition group-hover:gap-2">
                  Explore <ArrowRight size={18} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ─── FEATURED PRODUCTS ─── */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">Featured Products</h2>
            <p className="mt-3 text-gray-500">Hand-picked best sellers loved by our customers</p>
          </div>

          {loadingFeatured ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm animate-pulse"
                >
                  <div className="h-48 bg-gray-200" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 w-24 rounded bg-gray-200" />
                    <div className="h-5 w-3/4 rounded bg-gray-200" />
                    <div className="h-6 w-20 rounded bg-gray-200" />
                    <div className="h-10 w-full rounded-xl bg-gray-200" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {liveFeatured.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-10 text-center">
            <Link
              href="/products/daily"
              className="inline-flex items-center gap-1 text-indigo-600 font-semibold transition hover:gap-2 hover:text-indigo-700"
            >
              View All Products <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── SERVICES ─── */}
      <section className="bg-gradient-to-b from-amber-50 to-orange-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Our Automobile Services
            </h2>
            <p className="mt-3 text-gray-500">
              Professional vehicle care at your doorstep
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="group rounded-2xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 transition group-hover:bg-amber-500 group-hover:text-white">
                    <Icon size={30} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800">{service.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{service.description}</p>
                  <p className="mt-4 text-lg font-bold text-amber-600">
                    Starting {service.price}
                  </p>
                  <Link
                    href="/automobiles/services"
                    className="mt-4 block w-full rounded-xl border-2 border-amber-500 py-2.5 text-center text-sm font-semibold text-amber-600 transition hover:bg-amber-500 hover:text-white active:scale-95"
                  >
                    Book Now
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ─── */}
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 md:grid-cols-2">
          {/* left – text */}
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Why Choose{' '}
              <span className="text-indigo-600">Pankaj Automobiles?</span>
            </h2>
            <p className="mt-4 text-gray-500">
              We are committed to delivering the best products and services to our community. With
              years of experience and a passion for quality, we've become the most trusted name in
              town.
            </p>
          </div>

          {/* right – feature list */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {whyUsFeatures.map((feature) => (
              <div
                key={feature}
                className="flex items-center gap-3 rounded-xl bg-gray-50 p-4 transition hover:bg-indigo-50"
              >
                <CheckCircle size={22} className="shrink-0 text-green-500" />
                <span className="font-medium text-gray-700">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              What Our Customers Say
            </h2>
            <p className="mt-3 text-gray-500">
              Real feedback from our valued customers
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {testimonials.map((t, idx) => (
              <article
                key={idx}
                className="rounded-2xl bg-white p-8 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Quote size={28} className="mb-4 text-indigo-200" />
                <p className="text-gray-600 italic">&ldquo;{t.text}&rdquo;</p>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-gray-800">{t.name}</p>
                    <Stars count={t.rating} />
                  </div>
                  <Heart size={18} className="text-red-400" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── NEWSLETTER / CTA ─── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-purple-700 py-20 text-white">
        {/* decorative circles */}
        <div className="absolute -left-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-20 -right-20 h-80 w-80 rounded-full bg-purple-400/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
          <Sparkles size={36} className="mx-auto mb-4 text-amber-300" />
          <h2 className="text-3xl font-extrabold sm:text-4xl">
            Stay Updated with Latest Products &amp; Offers
          </h2>
          <p className="mt-3 text-indigo-200">
            Subscribe to our newsletter and never miss out on new arrivals and exclusive deals.
          </p>

          <form
            onSubmit={handleNewsletterSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 rounded-xl bg-white/20 px-5 py-3 text-white placeholder-indigo-200 outline-none backdrop-blur-sm transition focus:bg-white/30 focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-amber-600 hover:scale-105 active:scale-95"
            >
              <Send size={18} /> Subscribe
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
