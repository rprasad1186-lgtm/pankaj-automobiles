'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import {
  ChevronRight,
  Star,
  ShoppingCart,
  Minus,
  Plus,
  ShieldCheck,
  RotateCcw,
  Truck,
  Package,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useCart } from '@/context/CartContext';
import ReviewForm from '@/components/ui/ReviewForm';

function ProductDetailContent() {
  const params = useParams();
  const id = params?.id;
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(null);

  const [selectedImage, setSelectedImage] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!id) return;

    let cancelled = false;
    const fetchProduct = async () => {
      setLoading(true);
      setNotFound(false);
      setError(null);
      setSelectedImage(0);
      setImgError(false);
      setQuantity(1);

      try {
        const res = await fetch(`/api/products/${id}`);
        if (res.status === 404) {
          if (!cancelled) setNotFound(true);
          return;
        }
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || data.message || 'Failed to load product');
        }
        const fetched = data.product || data;
        if (!fetched || !fetched._id) {
          if (!cancelled) setNotFound(true);
          return;
        }
        if (!cancelled) {
          setProduct(fetched);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load product details.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProduct();
    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleDecreaseQty = () => {
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncreaseQty = () => {
    const maxStock = product?.stock || 1;
    setQuantity((q) => Math.min(maxStock, q + 1));
  };

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;

    const cartProduct = {
      ...product,
      id: product._id || product.id,
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartProduct);
    }

    toast.success(
      `Added ${quantity} × ${product.name} to cart`
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 h-4 w-64 animate-pulse rounded bg-slate-200" />
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div className="aspect-square w-full animate-pulse rounded-2xl bg-slate-200" />
            <div className="space-y-4">
              <div className="h-6 w-32 animate-pulse rounded-full bg-slate-200" />
              <div className="h-9 w-3/4 animate-pulse rounded bg-slate-200" />
              <div className="h-5 w-40 animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-48 animate-pulse rounded bg-slate-200" />
              <div className="h-28 w-full animate-pulse rounded bg-slate-200" />
              <div className="h-12 w-full animate-pulse rounded-xl bg-slate-200" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (notFound || error || !product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-slate-50 px-4 py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
          {error ? (
            <AlertCircle className="h-8 w-8 text-red-500" />
          ) : (
            <Package className="h-8 w-8" />
          )}
        </div>
        <h1 className="text-2xl font-bold text-slate-900">
          {error ? 'Something went wrong' : 'Product Not Found'}
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-500">
          {error
            ? error
            : "The product you're looking for doesn't exist or may have been removed."}
        </p>
        <Link
          href="/products/daily"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Daily Products
        </Link>
      </div>
    );
  }

  const isAutomobile = product.category === 'automobile';
  const categoryLabel = isAutomobile ? 'Auto Products' : 'Daily Products';
  const categoryHref = isAutomobile ? '/automobiles/products' : '/products/daily';

  const images = Array.isArray(product.images) ? product.images.filter(Boolean) : [];
  const activeImage = images[selectedImage];
  const hasDiscount =
    product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100
      )
    : 0;
  const inStock = product.stock > 0;
  const reviews = Array.isArray(product.reviews) ? product.reviews : [];

  return (
    <div className="min-h-screen bg-slate-50 pb-16 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-sm text-slate-500"
        >
          <Link href="/" className="transition hover:text-indigo-600">
            Home
          </Link>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <Link href={categoryHref} className="transition hover:text-indigo-600">
            {categoryLabel}
          </Link>
          <ChevronRight className="h-4 w-4 text-slate-400" />
          <span className="truncate font-medium text-slate-900">
            {product.name}
          </span>
        </nav>

        {/* Product Main Section */}
        <div className="grid grid-cols-1 gap-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8 lg:grid-cols-2">
          {/* Left Column: Image Showcase */}
          <div className="flex flex-col gap-4">
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 via-slate-50 to-violet-50 ring-1 ring-slate-200/60">
              {activeImage && !imgError ? (
                <img
                  src={activeImage}
                  alt={product.name}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center">
                  <div className="mb-3 flex h-24 w-24 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/25">
                    <Package className="h-12 w-12" />
                  </div>
                  <span className="text-sm font-medium capitalize text-slate-500">
                    {product.subCategory || product.category}
                  </span>
                </div>
              )}

              {hasDiscount && (
                <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white shadow-sm">
                  {discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Thumbnail Strip */}
            {images.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-1">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setSelectedImage(idx);
                      setImgError(false);
                    }}
                    className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition ${
                      selectedImage === idx
                        ? 'border-indigo-600 ring-2 ring-indigo-600/20'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Product Info & Actions */}
          <div className="flex flex-col">
            {/* Badges */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold capitalize text-indigo-700">
                {categoryLabel}
              </span>
              {product.subCategory && (
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
                  {product.subCategory}
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              {product.name}
            </h1>

            {/* Rating & Reviews */}
            <div className="mt-3 flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.round(product.rating || 0)
                        ? 'fill-amber-400 text-amber-400'
                        : 'fill-slate-200 text-slate-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-slate-800">
                {(product.rating || 0).toFixed(1)}
              </span>
              <span className="text-sm text-slate-500">
                ({product.numReviews || reviews.length}{' '}
                {(product.numReviews || reviews.length) === 1 ? 'review' : 'reviews'})
              </span>
            </div>

            {/* Price */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-extrabold text-slate-900">
                ₹{product.price?.toLocaleString('en-IN')}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-slate-400 line-through">
                    ₹{product.originalPrice?.toLocaleString('en-IN')}
                  </span>
                  <span className="rounded-md bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                    {discountPercent}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Stock Status */}
            <div className="mt-4">
              {inStock ? (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  In Stock ({product.stock} available)
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-600">
                  <AlertCircle className="h-4 w-4" />
                  Out of Stock
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-5 leading-relaxed text-slate-600">
              {product.description}
            </p>

            {/* Quantity & Add to Cart */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="inline-flex items-center self-start rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={handleDecreaseQty}
                  disabled={!inStock || quantity <= 1}
                  aria-label="Decrease quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-bold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncreaseQty}
                  disabled={!inStock || quantity >= product.stock}
                  aria-label="Increase quantity"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={!inStock}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
              >
                <ShoppingCart className="h-4 w-4" />
                {inStock ? 'Add to Cart' : 'Out of Stock'}
              </button>
            </div>

            {/* Store Guarantees */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-100 pt-6 sm:grid-cols-3">
              <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3">
                <ShieldCheck className="h-5 w-5 shrink-0 text-indigo-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Quality Assured
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3">
                <RotateCcw className="h-5 w-5 shrink-0 text-indigo-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Easy Returns
                </span>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl bg-slate-50 p-3">
                <Truck className="h-5 w-5 shrink-0 text-indigo-600" />
                <span className="text-xs font-semibold text-slate-700">
                  Fast Local Delivery
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section className="mt-10 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-slate-200/80 sm:p-8">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="h-5 w-5 text-indigo-600" />
            <h2 className="text-xl font-bold text-slate-900">
              Customer Reviews ({reviews.length})
            </h2>
          </div>

          {reviews.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No reviews yet. Be the first to share your feedback on this product!
            </p>
          ) : (
            <div className="mt-6 divide-y divide-slate-100">
              {reviews.map((review, idx) => (
                <div key={review._id || idx} className="py-5 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-slate-900">
                        {review.user || 'Customer'}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3.5 w-3.5 ${
                              i < (review.rating || 0)
                                ? 'fill-amber-400 text-amber-400'
                                : 'fill-slate-200 text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    {review.date && (
                      <span className="text-xs text-slate-400">
                        {new Date(review.date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                        })}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
                </div>
              ))}
            </div>
          )}

          <ReviewForm
            type="product"
            targetId={product._id}
            onReviewAdded={(updated) => setProduct(updated)}
          />
        </section>
      </div>
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl animate-pulse">
            <div className="mb-8 h-5 w-64 rounded bg-slate-200" />
            <div className="grid grid-cols-1 gap-10 rounded-3xl bg-white p-6 shadow-sm lg:grid-cols-2 lg:p-10">
              <div className="aspect-square rounded-2xl bg-slate-200" />
              <div className="space-y-4">
                <div className="h-6 w-32 rounded bg-slate-200" />
                <div className="h-9 w-3/4 rounded bg-slate-200" />
                <div className="h-8 w-40 rounded bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      }
    >
      <ProductDetailContent />
    </Suspense>
  );
}
