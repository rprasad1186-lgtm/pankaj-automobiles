import Link from 'next/link';
import {
  ShoppingBag,
  Car,
  Wrench,
  ShieldCheck,
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Package,
  Sparkles,
  BadgeIndianRupee,
  ArrowRight,
  CheckCircle2,
  Umbrella,
  Gamepad2,
  Smartphone,
  Cog,
} from 'lucide-react';

export const metadata = {
  title: 'About Us | Pankaj Automobiles',
  description:
    'Learn about Pankaj Automobiles — serving our community with quality daily essentials and trusted automobile care under one roof.',
};

const highlights = [
  {
    value: '500+',
    label: 'Products',
    sublabel: 'Daily essentials & auto parts',
    icon: Package,
    color: 'text-indigo-600 bg-indigo-50',
  },
  {
    value: '1000+',
    label: 'Happy Customers',
    sublabel: 'Trusted across the community',
    icon: Users,
    color: 'text-amber-600 bg-amber-50',
  },
  {
    value: 'Expert',
    label: 'Mechanics',
    sublabel: 'Trained & certified technicians',
    icon: Wrench,
    color: 'text-emerald-600 bg-emerald-50',
  },
  {
    value: '100%',
    label: 'Genuine Parts',
    sublabel: 'Authentic & warranty-backed',
    icon: ShieldCheck,
    color: 'text-purple-600 bg-purple-50',
  },
];

const coreValues = [
  {
    title: 'Quality First',
    description:
      'Every product on our shelves and every spare part used in our workshop is carefully vetted for durability, safety, and long-term performance.',
    icon: Award,
    gradient: 'from-indigo-500 to-blue-500',
  },
  {
    title: 'Transparent Pricing',
    description:
      'No hidden charges or surprise bills. Whether you are buying a gift or booking a full vehicle service, you get honest, upfront pricing.',
    icon: BadgeIndianRupee,
    gradient: 'from-amber-500 to-orange-500',
  },
  {
    title: 'Customer Happiness',
    description:
      'We build lasting relationships with every visitor by listening closely, recommending what truly fits, and standing behind our work.',
    icon: Heart,
    gradient: 'from-rose-500 to-pink-500',
  },
  {
    title: 'Skilled Technicians',
    description:
      'Our experienced mechanics combine hands-on expertise with modern diagnostic tools to keep your cars and two-wheelers running smoothly.',
    icon: Wrench,
    gradient: 'from-emerald-500 to-teal-500',
  },
];

export default function AboutPage() {
  return (
    <div className="bg-gray-50">
      {/* ─── HERO BANNER ─── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-indigo-900 text-white">
        <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-purple-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-indigo-100 backdrop-blur-sm">
              <Sparkles size={15} className="text-amber-300" />
              Your Trusted Neighbourhood Destination
            </span>
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              About Pankaj Automobiles
            </h1>
            <p className="mt-5 text-lg text-indigo-100 sm:text-xl">
              Serving Our Community with Quality Products &amp; Trusted Vehicle Care
            </p>
          </div>
        </div>
      </section>

      {/* ─── KEY NUMBERS / HIGHLIGHTS BAR ─── */}
      <section className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-md transition-transform duration-200 hover:-translate-y-1"
              >
                <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                  <Icon size={26} />
                </div>
                <div>
                  <div className="text-2xl font-extrabold text-gray-900">{item.value}</div>
                  <div className="text-sm font-semibold text-gray-800">{item.label}</div>
                  <div className="text-xs text-gray-500">{item.sublabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── OUR STORY ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
              Our Story
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Two Worlds Under One Trusted Roof
            </h2>
            <p className="mt-5 text-base leading-relaxed text-gray-600 sm:text-lg">
              Pankaj Automobiles was founded with a simple yet powerful idea: families shouldn&apos;t
              have to visit multiple stores for everyday essentials and dependable vehicle care.
              Over the years, we have grown into a beloved community hub that brings convenience,
              quality, and warmth together in one place.
            </p>
            <p className="mt-4 text-base leading-relaxed text-gray-600 sm:text-lg">
              On one side of our store, you&apos;ll find a curated collection of{' '}
              <span className="font-semibold text-gray-900">everyday essentials</span> — from
              exciting kids&apos; toys and trendy umbrellas to smart gadgets and stylish accessories.
              On the other side, our{' '}
              <span className="font-semibold text-gray-900">full-service automobile centre</span>{' '}
              delivers thorough car washing, precision car repair, two-wheeler servicing, and 100%
              genuine auto parts.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {[
                'Toys, Umbrellas & Daily Gadgets',
                'Professional Car Washing & Detailing',
                'Complete Car & Bike Servicing',
                '100% Genuine Spare Parts',
              ].map((point) => (
                <div key={point} className="flex items-center gap-2.5 text-sm font-medium text-gray-700">
                  <CheckCircle2 size={18} className="shrink-0 text-emerald-500" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Story Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-br from-indigo-600 to-indigo-800 p-6 text-white shadow-lg">
                <ShoppingBag size={32} className="text-amber-300" />
                <h3 className="mt-4 text-lg font-bold">Everyday Essentials</h3>
                <p className="mt-1.5 text-sm text-indigo-100">
                  Handpicked toys, trendy umbrellas, gadgets, and daily-use accessories for the whole family.
                </p>
                <div className="mt-4 flex gap-2 text-indigo-200">
                  <Gamepad2 size={18} />
                  <Umbrella size={18} />
                  <Smartphone size={18} />
                </div>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="text-3xl font-extrabold text-indigo-600">100%</div>
                <div className="mt-1 text-sm font-semibold text-gray-900">Customer-First Approach</div>
                <p className="mt-1 text-xs text-gray-500">
                  Honest recommendations and dependable after-service support.
                </p>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <Cog size={28} className="text-amber-500" />
                <div className="mt-3 text-lg font-bold text-gray-900">Genuine Parts</div>
                <p className="mt-1 text-xs text-gray-500">
                  OEM-grade spares for cars and two-wheelers so your ride stays safe.
                </p>
              </div>
              <div className="rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 p-6 text-white shadow-lg">
                <Car size={32} className="text-white" />
                <h3 className="mt-4 text-lg font-bold">Automobile Solutions</h3>
                <p className="mt-1.5 text-sm text-amber-50">
                  Car washing, diagnostics, mechanical repairs, and two-wheeler servicing by experts.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── MISSION & VISION ─── */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
              Our Purpose
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Mission &amp; Vision
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {/* Mission Card */}
            <div className="relative overflow-hidden rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 to-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
                <Target size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-gray-600">
                To make everyday shopping delightful and vehicle maintenance stress-free by offering
                dependable daily-use products, authentic spare parts, and skilled automobile
                services at fair, transparent prices — all backed by warm, personal service.
              </p>
            </div>

            {/* Vision Card */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50/80 to-white p-8 shadow-sm transition-shadow hover:shadow-md">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-500 text-white shadow-md shadow-amber-200">
                <Eye size={28} />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-gray-900">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-gray-600">
                To be the most trusted neighbourhood store and automotive care centre in the region
                — known for uncompromising quality, modern service standards, and a community-first
                spirit that keeps families coming back with confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CORE VALUES ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-indigo-600">
            What Guides Us
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Our Core Values
          </h2>
          <p className="mt-3 text-gray-600">
            The principles behind every product we stock and every vehicle we service.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreValues.map((value) => {
            const Icon = value.icon;
            return (
              <div
                key={value.title}
                className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${value.gradient} text-white shadow-sm`}
                >
                  <Icon size={24} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{value.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── BOTTOM CTA BANNER ─── */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-16">
          <div className="absolute -top-16 -right-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-16 -left-16 h-64 w-64 rounded-full bg-amber-400/10 blur-2xl" />

          <div className="relative mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold sm:text-4xl">
              Ready to Shop or Service Your Vehicle?
            </h2>
            <p className="mt-4 text-base text-indigo-100 sm:text-lg">
              Explore our latest collection of everyday essentials or book a trusted automobile
              service with our expert mechanics today.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/products/daily"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-base font-semibold text-indigo-700 shadow-md transition hover:bg-indigo-50 sm:w-auto"
              >
                <ShoppingBag size={20} />
                Shop Daily Essentials
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/automobiles"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-7 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-amber-400 sm:w-auto"
              >
                <Car size={20} />
                Explore Auto Services
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
