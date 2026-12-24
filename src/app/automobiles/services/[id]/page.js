'use client';

import { Suspense, useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft,
  Bike,
  CheckCircle2,
  Clock,
  Droplets,
  MessageSquare,
  ShieldCheck,
  Star,
  Wrench,
} from 'lucide-react';
import BookingForm from '@/components/services/BookingForm';
import ReviewForm from '@/components/ui/ReviewForm';

const SERVICE_TYPE_META = {
  'car-wash': {
    label: 'Car Wash',
    icon: Droplets,
    gradient: 'from-sky-500 via-blue-600 to-indigo-600',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    checklist: [
      'High-pressure exterior foam wash & rinse',
      'Interior vacuuming & dashboard polish',
      'Alloy wheel & tyre dressing',
      'Streak-free glass & mirror cleaning',
    ],
  },
  'car-repair': {
    label: 'Car Repair',
    icon: Wrench,
    gradient: 'from-amber-500 via-orange-600 to-red-600',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    checklist: [
      'Comprehensive multi-point vehicle inspection',
      'Genuine OEM / high-grade spare parts',
      'Engine diagnostics & fluid top-up check',
      'Post-service road test & quality assurance',
    ],
  },
  'two-wheeler': {
    label: 'Two-Wheeler',
    icon: Bike,
    gradient: 'from-emerald-500 via-teal-600 to-cyan-600',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    checklist: [
      'Engine oil check & air filter cleaning',
      'Brake shoe & chain tension adjustment',
      'Spark plug, battery & electrical check',
      'Complete foam wash & polish',
    ],
  },
};

function ServiceDetailSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 h-5 w-40 animate-pulse rounded bg-slate-200" />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="h-72 animate-pulse rounded-2xl bg-slate-200" />
          <div className="h-48 animate-pulse rounded-2xl bg-slate-200" />
        </div>
        <div className="lg:col-span-5">
          <div className="h-[520px] animate-pulse rounded-2xl bg-slate-200" />
        </div>
      </div>
    </div>
  );
}

function ServiceDetailContent() {
  const params = useParams();
  const id = params?.id;

  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!id) return;

    let active = true;
    const fetchService = async () => {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await fetch(`/api/services/${id}`);
        if (!res.ok) {
          if (active) setNotFound(true);
          return;
        }
        const data = await res.json();
        const item = data.service || data;
        if (active) {
          if (!item || !item._id) {
            setNotFound(true);
          } else {
            setService(item);
          }
        }
      } catch {
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchService();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <ServiceDetailSkeleton />;
  }

  if (notFound || !service) {
    return (
      <div className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <Wrench className="h-8 w-8" />
        </div>
        <h1 className="text-2xl font-bold text-slate-900">Service Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The automobile service you are looking for does not exist or may have been
          removed.
        </p>
        <Link
          href="/automobiles/services"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-amber-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Automobile Services
        </Link>
      </div>
    );
  }

  const meta = SERVICE_TYPE_META[service.serviceType] || {
    label: service.serviceType || 'Service',
    icon: Wrench,
    gradient: 'from-amber-500 via-orange-500 to-amber-700',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    checklist: [
      'Trained & certified mechanics',
      'Transparent pricing with no hidden charges',
      'Quality inspection before delivery',
    ],
  };

  const IconComponent = meta.icon;
  const hasImage =
    Array.isArray(service.images) &&
    service.images.length > 0 &&
    Boolean(service.images[0]);
  const formattedPrice = Number(service.price || 0).toLocaleString('en-IN');
  const displayRating = Number(service.rating || 0).toFixed(1);
  const reviews = Array.isArray(service.reviews) ? service.reviews : [];

  return (
    <div className="min-h-screen bg-slate-50 py-8 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/automobiles/services"
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-amber-600"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Automobile Services
        </Link>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Service Showcase + Reviews */}
          <div className="space-y-6 lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Showcase Header */}
              <div className="relative h-64 w-full sm:h-80">
                {hasImage ? (
                  <img
                    src={service.images[0]}
                    alt={service.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${meta.gradient}`}
                  >
                    <div className="rounded-3xl bg-white/15 p-8 backdrop-blur-sm ring-1 ring-white/25">
                      <IconComponent className="h-16 w-16 text-white" />
                    </div>
                  </div>
                )}

                <span
                  className={`absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold shadow-sm ${meta.badgeClass}`}
                >
                  <IconComponent className="h-3.5 w-3.5" />
                  {meta.label}
                </span>
              </div>

              {/* Details */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`h-4 w-4 ${
                            star <= Math.round(Number(service.rating || 0))
                              ? 'fill-amber-400 text-amber-400'
                              : 'fill-slate-100 text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm font-semibold text-slate-800">
                      {displayRating}
                    </span>
                    <span className="text-sm text-slate-500">
                      ({service.numReviews || reviews.length} reviews)
                    </span>
                  </div>

                  {service.duration && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                      <Clock className="h-3.5 w-3.5 text-amber-600" />
                      {service.duration}
                    </span>
                  )}
                </div>

                <h1 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  {service.name}
                </h1>

                <div className="mt-3 flex items-baseline gap-2">
                  <span className="text-sm font-medium text-slate-500">Starting at</span>
                  <span className="text-3xl font-extrabold text-amber-600">
                    ₹{formattedPrice}
                  </span>
                </div>

                <p className="mt-5 leading-relaxed text-slate-600">
                  {service.description}
                </p>

                {/* What's Included Checklist */}
                <div className="mt-8 rounded-2xl bg-slate-50 p-5">
                  <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-slate-900">
                    <ShieldCheck className="h-5 w-5 text-amber-600" />
                    What&apos;s Included
                  </h2>
                  <ul className="space-y-2.5">
                    {meta.checklist.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Customer Reviews */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-slate-900">
                <MessageSquare className="h-5 w-5 text-amber-600" />
                Customer Reviews ({reviews.length})
              </h2>

              {reviews.length === 0 ? (
                <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-500">
                  No customer reviews yet for this service. Book today and share your
                  experience!
                </p>
              ) : (
                <div className="space-y-4">
                  {reviews.map((rev, idx) => (
                    <div
                      key={rev._id || idx}
                      className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                    >
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="font-semibold text-slate-900">
                          {rev.user || 'Verified Customer'}
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star
                              key={star}
                              className={`h-3.5 w-3.5 ${
                                star <= Number(rev.rating || 0)
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'fill-slate-200 text-slate-300'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-slate-600">{rev.comment}</p>
                      {rev.date && (
                        <p className="mt-2 text-xs text-slate-400">
                          {new Date(rev.date).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <ReviewForm
                type="service"
                targetId={service._id}
                onReviewAdded={(updated) => setService(updated)}
              />
            </div>
          </div>

          {/* Right Column: Sticky Booking Form */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <BookingForm service={service} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ServiceDetailPage() {
  return (
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <ServiceDetailContent />
    </Suspense>
  );
}
