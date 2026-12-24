'use client';

import Link from 'next/link';
import toast from 'react-hot-toast';
import {
  ShoppingCart,
  Star,
  Eye,
  Umbrella,
  Gamepad2,
  Sparkles,
  Smartphone,
  Car,
  Package,
} from 'lucide-react';
import { useCart } from '@/context/CartContext';

const SUBCATEGORY_VISUALS = [
  {
    keywords: ['umbrella', 'rain'],
    icon: Umbrella,
    gradient: 'from-sky-500 via-blue-600 to-indigo-700',
  },
  {
    keywords: ['toy', 'game', 'gaming'],
    icon: Gamepad2,
    gradient: 'from-purple-500 via-fuchsia-600 to-pink-600',
  },
  {
    keywords: ['beauty', 'cosmetic', 'care', 'grooming', 'sparkle'],
    icon: Sparkles,
    gradient: 'from-rose-400 via-pink-500 to-fuchsia-600',
  },
  {
    keywords: ['electronic', 'mobile', 'phone', 'gadget', 'tech'],
    icon: Smartphone,
    gradient: 'from-cyan-500 via-blue-600 to-indigo-700',
  },
  {
    keywords: ['auto', 'car', 'vehicle', 'bike', 'spare'],
    icon: Car,
    gradient: 'from-amber-500 via-orange-500 to-red-600',
  },
];

const DEFAULT_VISUAL = {
  icon: Package,
  gradient: 'from-indigo-500 via-indigo-600 to-slate-700',
};

function getSubCategoryVisual(subCategory = '') {
  const normalized = subCategory.toLowerCase();
  const match = SUBCATEGORY_VISUALS.find((entry) =>
    entry.keywords.some((kw) => normalized.includes(kw))
  );
  return match || DEFAULT_VISUAL;
}

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  if (!product) return null;

  const {
    _id,
    name = 'Untitled Product',
    price = 0,
    originalPrice,
    subCategory,
    category,
    images = [],
    stock = 0,
    rating = 0,
    numReviews = 0,
  } = product;

  const productHref = `/products/${_id}`;
  const isOutOfStock = stock <= 0;
  const hasDiscount =
    typeof originalPrice === 'number' && originalPrice > price && price >= 0;
  const discountPercent = hasDiscount
    ? Math.round(((originalPrice - price) / originalPrice) * 100)
    : 0;

  const hasImage = Array.isArray(images) && images.length > 0 && Boolean(images[0]);
  const { icon: PlaceholderIcon, gradient } = getSubCategoryVisual(
    subCategory || category
  );

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    addToCart({
      ...product,
      id: product.id || _id,
    });
    toast.success(`${name} added to cart!`);
  };

  const formattedRating = Number(rating || 0).toFixed(1);

  return (
    <div className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col">
      {/* Image / Placeholder Area */}
      <Link
        href={productHref}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-gray-100"
      >
        {hasImage ? (
          <img
            src={images[0]}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div
            className={`relative w-full h-full bg-gradient-to-br ${gradient} flex items-center justify-center`}
          >
            {/* Subtle radial dot pattern */}
            <div
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
                backgroundSize: '18px 18px',
              }}
            />
            <PlaceholderIcon className="relative w-14 h-14 text-white/90 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
          </div>
        )}

        {/* Discount Badge */}
        {hasDiscount && discountPercent > 0 && (
          <span className="absolute top-3 left-3 bg-rose-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
            {discountPercent}% OFF
          </span>
        )}

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-gray-900/55 backdrop-blur-[1px] flex items-center justify-center">
            <span className="bg-gray-900/90 text-white text-xs font-semibold uppercase tracking-wider px-3.5 py-1.5 rounded-full border border-white/20">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1">
        {/* SubCategory Pill & Rating */}
        <div className="flex items-center justify-between gap-2 mb-2">
          {subCategory ? (
            <span className="inline-block text-[11px] font-medium text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full truncate max-w-[60%]">
              {subCategory}
            </span>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-1 text-xs text-gray-600 shrink-0">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-gray-800">{formattedRating}</span>
            <span className="text-gray-400">({numReviews})</span>
          </div>
        </div>

        {/* Title */}
        <Link
          href={productHref}
          className="text-base font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-1 mb-2"
          title={name}
        >
          {name}
        </Link>

        {/* Price */}
        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-lg font-bold text-gray-900">
            ₹{Number(price).toLocaleString('en-IN')}
          </span>
          {hasDiscount && (
            <span className="text-sm text-gray-400 line-through">
              ₹{Number(originalPrice).toLocaleString('en-IN')}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold transition-colors ${
              isOutOfStock
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 text-white hover:bg-indigo-700 active:bg-indigo-800 cursor-pointer'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            <span>{isOutOfStock ? 'Out of Stock' : 'Add to Cart'}</span>
          </button>

          <Link
            href={productHref}
            className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
            aria-label={`View ${name}`}
          >
            <Eye className="w-4 h-4" />
            <span>View</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
