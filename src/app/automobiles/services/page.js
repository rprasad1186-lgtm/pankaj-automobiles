'use client';

import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import {
  Search,
  Wrench,
  Droplets,
  Bike,
  Sparkles,
  AlertCircle,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import ServiceCard from '@/components/services/ServiceCard';

const FILTER_PILLS = [
  { label: 'All', value: 'all', icon: Sparkles },
  { label: 'Car Wash', value: 'car-wash', icon: Droplets },
  { label: 'Car Repair', value: 'car-repair', icon: Wrench },
  { label: 'Two-Wheeler', value: 'two-wheeler', icon: Bike },
];

const SORT_OPTIONS = [
  { label: 'Recommended', value: 'featured' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Highest Rated', value: 'rating' },
];

export default function AutomobileServicesPage() {
  const [services, setServices] = useState([]);
  const [serviceType, setServiceType] = useState('all');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sort, setSort] = useState('featured');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [seeding, setSeeding] = useState(false);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 350);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchServices = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams();
      if (serviceType && serviceType !== 'all') {
        params.set('serviceType', serviceType);
      }
      if (debouncedSearch) {
        params.set('search', debouncedSearch);
      }
      if (sort) {
        params.set('sort', sort);
      }

      const queryString = params.toString();
      const res = await fetch(`/api/services${queryString ? `?${queryString}` : ''}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to load services.');
      }

      const list = Array.isArray(data) ? data : data.services || [];
      setServices(list);
    } catch (err) {
      setError(err.message || 'Unable to fetch automobile services.');
    } finally {
      setLoading(false);
    }
  }, [serviceType, debouncedSearch, sort]);

  useEffect(() => {
    fetchServices();
  }, [fetchServices]);

  const handleLoadSampleServices = async () => {
    setSeeding(true);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to seed sample services.');
      }
      toast.success('Sample services loaded!');
      await fetchServices();
    } catch (err) {
      toast.error(err.message || 'Could not load sample services.');
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-700 px-4 py-14 text-white shadow-sm">
        <div className="mx-auto max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur-sm">
            <Wrench className="h-3.5 w-3.5" />
            Pankaj Automobiles Workshop
          </div>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Automobile Services
          </h1>
          <p className="mt-3 max-w-2xl text-base text-amber-50 sm:text-lg">
            Car Washing, Car Repairing &amp; Two-Wheeler Care — trusted mechanics,
            transparent pricing, and quick turnaround.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Filter Pills + Search & Sort Controls */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {FILTER_PILLS.map((pill) => {
              const Icon = pill.icon;
              const isActive = serviceType === pill.value;
              return (
                <button
                  key={pill.value}
                  type="button"
                  onClick={() => setServiceType(pill.value)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Search & Sort */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search services..."
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-4 pl-10 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              />
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3 h-4 w-4 text-slate-400" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                aria-label="Sort services"
                className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-8 pl-9 text-sm font-medium text-slate-700 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 sm:w-auto"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 text-red-600" />
              <p className="text-sm font-medium">{error}</p>
            </div>
            <button
              type="button"
              onClick={fetchServices}
              className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
              >
                <div className="h-48 animate-pulse bg-slate-200" />
                <div className="space-y-3 p-5">
                  <div className="h-4 w-24 animate-pulse rounded bg-slate-200" />
                  <div className="h-6 w-3/4 animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-full animate-pulse rounded bg-slate-200" />
                  <div className="h-4 w-2/3 animate-pulse rounded bg-slate-200" />
                  <div className="flex items-center justify-between pt-4">
                    <div className="h-6 w-24 animate-pulse rounded bg-slate-200" />
                    <div className="h-10 w-32 animate-pulse rounded-xl bg-slate-200" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : services.length === 0 ? (
          /* Empty State */
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-amber-50 text-amber-600">
              <Wrench className="h-8 w-8" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">No services found</h2>
            <p className="mt-1.5 max-w-md text-sm text-slate-600">
              {debouncedSearch || serviceType !== 'all'
                ? 'Try clearing your search or switching category filters.'
                : 'Your service catalog is currently empty. Load sample services to get started.'}
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {(debouncedSearch || serviceType !== 'all') && (
                <button
                  type="button"
                  onClick={() => {
                    setServiceType('all');
                    setSearchInput('');
                  }}
                  className="rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Clear Filters
                </button>
              )}
              <button
                type="button"
                onClick={handleLoadSampleServices}
                disabled={seeding}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 disabled:opacity-60"
              >
                {seeding ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading Sample Services...
                  </>
                ) : (
                  'Load Sample Services'
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Services Grid */
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service._id} service={service} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
