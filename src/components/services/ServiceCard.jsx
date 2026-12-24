'use client';

import Link from 'next/link';
import { Droplets, Wrench, Bike, Clock, Star, ArrowRight } from 'lucide-react';

const SERVICE_TYPE_META = {
  'car-wash': {
    label: 'Car Wash',
    icon: Droplets,
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
  },
  'car-repair': {
    label: 'Car Repair',
    icon: Wrench,
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  },
  'two-wheeler': {
    label: 'Two-Wheeler',
    icon: Bike,
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  },
};

export default function ServiceCard({ service }) {
  if (!service) return null;

  const {
    _id,
    name,
    description,
    price,
    duration,
    serviceType,
    images = [],
    rating = 0,
    numReviews = 0,
  } = service;

  const meta = SERVICE_TYPE_META[serviceType] || {
    label: serviceType || 'Service',
    icon: Wrench,
    gradient: 'from-amber-500 via-orange-500 to-amber-700',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
  };

  const IconComponent = meta.icon;
  const hasImage = Array.isArray(images) && images.length > 0 && Boolean(images[0]);
  const formattedPrice = Number(price || 0).toLocaleString('en-IN');
  const displayRating = Number(rating || 0).toFixed(1);

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
      {/* Header Image or Gradient/Icon */}
      <div className="relative h-48 w-full overflow-hidden">
        {hasImage ? (
          <img
            src={images[0]}
            alt={name}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${meta.gradient}`}
          >
            <div className="rounded-2xl bg-white/15 p-5 backdrop-blur-sm ring-1 ring-white/25 transition-transform duration-300 group-hover:scale-110">
              <IconComponent className="h-12 w-12 text-white" />
            </div>
          </div>
        )}

        {/* Top-left serviceType badge */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm ${meta.badgeClass}`}
        >
          <IconComponent className="h-3.5 w-3.5" />
          {meta.label}
        </span>

        {/* Top-right duration badge */}
        {duration && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            <Clock className="h-3.5 w-3.5 text-amber-400" />
            {duration}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Rating */}
        <div className="mb-2 flex items-center gap-1.5">
          <div className="flex items-center gap-0.5 text-amber-500">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`h-4 w-4 ${
                  star <= Math.round(Number(rating || 0))
                    ? 'fill-amber-400 text-amber-400'
                    : 'fill-slate-100 text-slate-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-semibold text-slate-700">{displayRating}</span>
          <span className="text-xs text-slate-500">({numReviews})</span>
        </div>

        {/* Title */}
        <h3 className="mb-1.5 text-lg font-bold text-slate-900 transition-colors group-hover:text-amber-600">
          {name}
        </h3>

        {/* Description */}
        <p className="mb-4 line-clamp-2 flex-1 text-sm text-slate-600">
          {description}
        </p>

        {/* Footer: Price & Book Button */}
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <span className="block text-xs font-medium text-slate-500">Price</span>
            <span className="text-lg font-bold text-slate-900">
              Starting ₹{formattedPrice}
            </span>
          </div>

          <Link
            href={`/automobiles/services/${_id}`}
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2"
          >
            Book Service
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
