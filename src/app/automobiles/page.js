'use client';

import Link from 'next/link';
import {
  Wrench,
  Car,
  Bike,
  Droplets,
  Package,
  ArrowRight,
  ShieldCheck,
  Award,
  Clock,
  IndianRupee,
  CheckCircle2,
  Sparkles,
  CalendarCheck,
} from 'lucide-react';

const QUICK_SERVICES = [
  {
    title: 'Car Wash & Detailing',
    price: 'From ₹299',
    description: 'Foam wash, interior vacuuming & dashboard polish',
    icon: Droplets,
    href: '/automobiles/services',
  },
  {
    title: 'Car Repair & Diagnostics',
    price: 'From ₹499',
    description: 'Engine tune-up, brakes, AC service & battery check',
    icon: Car,
    href: '/automobiles/services',
  },
  {
    title: 'Two-Wheeler Servicing',
    price: 'From ₹199',
    description: 'Oil change, chain lubrication, brake & clutch care',
    icon: Bike,
    href: '/automobiles/services',
  },
];

const WHY_CHOOSE_US = [
  {
    title: 'Genuine Parts',
    description:
      '100% authentic OEM-grade spare parts, lubricants, and accessories backed by quality assurance.',
    icon: ShieldCheck,
  },
  {
    title: 'Experienced Mechanics',
    description:
      'Certified technicians trained across hatchbacks, sedans, SUVs, scooters, and motorcycles.',
    icon: Award,
  },
  {
    title: 'Same-Day Turnaround',
    description:
      'Fast, reliable workshop bay scheduling so your vehicle gets back on the road the same day.',
    icon: Clock,
  },
  {
    title: 'Transparent Pricing',
    description:
      'Upfront estimates with itemized billing and zero hidden charges before any work begins.',
    icon: IndianRupee,
  },
];

export default function AutomobilesHubPage() {
  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-amber-950 text-white">
        <div className="absolute inset-0 opacity-25 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500 via-orange-600/20 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-300 ring-1 ring-amber-400/30">
                <Sparkles className="h-3.5 w-3.5" />
                Pankaj Automobiles Workshop &amp; Store
              </div>
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Automobile Solutions
              </h1>
              <p className="mt-4 text-lg text-slate-300 sm:text-xl">
                Expert Vehicle Services &amp; Quality Auto Parts Under One Roof
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/automobiles/services"
                  className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:bg-amber-400"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Book a Service
                </Link>
                <Link
                  href="/automobiles/products"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition hover:border-amber-500/50 hover:bg-slate-800"
                >
                  <Package className="h-4 w-4 text-amber-400" />
                  Browse Auto Parts
                </Link>
              </div>
            </div>

            {/* Hero Visual Accent */}
            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-sm">
                <Wrench className="h-8 w-8 text-amber-400" />
                <p className="mt-3 text-2xl font-bold text-white">3+ Bays</p>
                <p className="text-xs text-slate-400">Dedicated Wash &amp; Repair</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 backdrop-blur-sm">
                <ShieldCheck className="h-8 w-8 text-orange-400" />
                <p className="mt-3 text-2xl font-bold text-white">100%</p>
                <p className="text-xs text-slate-400">Genuine Auto Spares</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Two Prominent Sub-Section Cards */}
      <section className="mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Automobile Services */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-200/60 transition hover:-translate-y-1 hover:border-amber-300 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 text-white shadow-md shadow-amber-500/25">
                  <Wrench className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold text-amber-700 ring-1 ring-amber-200">
                  Workshop &amp; Care
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
                Automobile Services
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Complete care for your 2-wheelers and 4-wheelers — from thorough Car Washing
                and precision Car Repairing to routine Two-Wheeler Servicing.
              </p>

              <ul className="mt-6 space-y-2.5">
                {[
                  'Expert technicians for cars, bikes & scooters',
                  'Transparent pricing with upfront service estimates',
                  'Easy online booking with preferred date & time slot',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link
                href="/automobiles/services"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white transition group-hover:bg-amber-600 sm:w-auto"
              >
                Explore Services
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Card 2: Automobile Products */}
          <div className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-8 shadow-lg shadow-slate-200/60 transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-xl">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 text-amber-400 shadow-md shadow-slate-900/20">
                  <Package className="h-7 w-7" />
                </div>
                <span className="rounded-full bg-orange-50 px-3.5 py-1 text-xs font-semibold text-orange-700 ring-1 ring-orange-200">
                  Parts &amp; Gear
                </span>
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
                Automobile Products
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Shop durable car parts, protective bike gear, premium cleaning kits, phone
                mounts, LED bulbs, and everyday driving accessories.
              </p>

              <ul className="mt-6 space-y-2.5">
                {[
                  'Car parts, wipers, filters & high-output LED bulbs',
                  'Microfiber cleaning kits, wax & interior care',
                  'Helmets, riding gloves, mobile mounts & bike gear',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-orange-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-100">
              <Link
                href="/automobiles/products"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition group-hover:bg-amber-400 sm:w-auto"
              >
                Shop Auto Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Service Highlights Strip */}
      <section className="mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-lg sm:p-8">
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                Quick Service Highlights
              </p>
              <h2 className="text-xl font-bold sm:text-2xl">
                Popular Workshop Packages
              </h2>
            </div>
            <Link
              href="/automobiles/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 transition hover:text-amber-300"
            >
              View all services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {QUICK_SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-800/60 p-5 transition hover:border-amber-500/50 hover:bg-slate-800"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-500/15 text-amber-400 ring-1 ring-amber-500/30">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-bold text-white group-hover:text-amber-300 transition">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-amber-400">
                      {service.price}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {service.description}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Service With Pankaj Automobiles */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            The Pankaj Automobiles Promise
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Why Service With Pankaj Automobiles?
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base">
            We combine skilled workmanship, genuine spares, and honest pricing so every
            visit is hassle-free.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-amber-200 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 ring-1 ring-amber-200/70">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
