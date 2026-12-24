'use client';

import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Search,
  X,
  Sparkles,
  SlidersHorizontal,
  PackageOpen,
  AlertCircle,
  RefreshCw,
  ShoppingBag,
} from 'lucide-react';
import toast from 'react-hot-toast';
import ProductCard from '@/components/products/ProductCard';

const SUB_CATEGORIES = [
  { label: 'All', value: 'all' },
  { label: 'Toys', value: 'toys' },
  { label: 'Umbrellas', value: 'umbrellas' },
  { label: 'Trending', value: 'trending' },
  { label: 'Accessories', value: 'accessories' },
  { label: 'Gadgets', value: 'gadgets' },
];

const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Top Rated', value: 'rating' },
];

function DailyProductsContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [error, setError] = useState(null);

  const [searchInput, setSearchInput] = useState(initialSearch);
  const [debouncedSearch, setDebouncedSearch] = useState(initialSearch.trim());
  const [subCategory, setSubCategory] = useState('all');
  const [sort, setSort] = useState('newest');

  // Sync search input if URL search param changes
  useEffect(() => {
    const paramSearch = searchParams.get('search') || '';
    setSearchInput(paramSearch);
    setDebouncedSearch(paramSearch.trim());
  }, [searchParams]);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
    }, 300);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ category: 'daily' });
      if (subCategory && subCategory !== 'all') {
        params.set('subCategory', subCategory);
      }
      if (debouncedSearch) {
        params.set('search', debouncedSearch);
      }
      if (sort) {
        params.set('sort', sort);
      }

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to load products');
      }

      const list = Array.isArray(data) ? data : data.products || [];
      setProducts(list);
    } catch (err) {
      setError(
        err.message ||
          'Unable to connect to the database. Please ensure MongoDB is running.'
      );
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [subCategory, debouncedSearch, sort]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSeedProducts = async () => {
    setSeeding(true);
    setError(null);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to load sample products');
      }
      toast.success('Sample products loaded!');
      await fetchProducts();
    } catch (err) {
      const msg =
        err.message || 'Could not load sample products. Check your database connection.';
      setError(msg);
      toast.error(msg);
    } finally {
      setSeeding(false);
    }
  };

  const handleResetFilters = () => {
    setSearchInput('');
    setDebouncedSearch('');
    setSubCategory('all');
    setSort('newest');
  };

  const hasActiveFilters = subCategory !== 'all' || debouncedSearch !== '';

  return (
    <div className="min-h-screen bg-slate-50 pb-16">
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-violet-800 text-white">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-300 via-transparent to-transparent" />
        <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-indigo-500/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-100 ring-1 ring-indigo-400/40">
                <Sparkles className="h-3.5 w-3.5" />
                Pankaj Automobiles Store
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                Daily Use Products
              </h1>
              <p className="mt-3 text-base text-indigo-100 sm:text-lg">
                Discover fun toys, trendy umbrellas, smart gadgets, and everyday essentials
                handpicked for quality and value.
              </p>
            </div>
            <div className="hidden md:flex items-center justify-center rounded-2xl bg-white/10 p-5 backdrop-blur-sm ring-1 ring-white/20">
              <ShoppingBag className="h-12 w-12 text-indigo-200" />
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Search, Filter Pills & Sort Controls */}
        <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/80 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search toys, umbrellas, gadgets..."
                aria-label="Search daily use products"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => setSearchInput('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-slate-400 hover:bg-slate-200/70 hover:text-slate-700"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Sort & Product Count */}
            <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
              <span className="text-sm font-medium text-slate-500">
                {loading
                  ? 'Loading products...'
                  : `${products.length} ${products.length === 1 ? 'product' : 'products'} found`}
              </span>

              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-slate-400" />
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sort products"
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700 transition focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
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

          {/* Sub-category Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
            {SUB_CATEGORIES.map((cat) => {
              const active = subCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  type="button"
                  onClick={() => setSubCategory(cat.value)}
                  className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                    active
                      ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-600/25'
                      : 'bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 text-red-800 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600" />
              <div>
                <p className="text-sm font-semibold">Unable to load products</p>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={fetchProducts}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-red-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-red-700"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Retry
            </button>
          </div>
        )}

        {/* Product Grid / Skeleton / Empty State */}
        <div className="mt-8">
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200/70"
                >
                  <div className="aspect-square w-full animate-pulse rounded-xl bg-slate-200" />
                  <div className="mt-4 space-y-2.5">
                    <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200" />
                    <div className="h-5 w-3/4 animate-pulse rounded bg-slate-200" />
                    <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200" />
                    <div className="pt-2 flex items-center justify-between">
                      <div className="h-6 w-20 animate-pulse rounded bg-slate-200" />
                      <div className="h-9 w-24 animate-pulse rounded-xl bg-slate-200" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-slate-200/80">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <PackageOpen className="h-8 w-8" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">
                {hasActiveFilters
                  ? 'No matching products found'
                  : 'No Daily Use Products yet'}
              </h2>
              <p className="mt-2 max-w-md text-sm text-slate-500">
                {error
                  ? 'We could not reach the database to fetch products. Check your MongoDB connection and try again.'
                  : hasActiveFilters
                  ? 'Try adjusting your search query or selecting a different sub-category.'
                  : 'Your store catalog is currently empty. Load sample products to populate toys, umbrellas, gadgets, and everyday essentials.'}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                  >
                    Clear Filters
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleSeedProducts}
                  disabled={seeding}
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Sparkles className="h-4 w-4" />
                  {seeding ? 'Loading Sample Products...' : 'Load Sample Products'}
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DailyProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 flex items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent" />
        </div>
      }
    >
      <DailyProductsContent />
    </Suspense>
  );
}
