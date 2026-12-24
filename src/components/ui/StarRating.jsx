'use client';

import { Star } from 'lucide-react';

export default function StarRating({ rating = 0, size = 16, showCount = false, count = 0 }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.25 && rating - fullStars < 0.75;
  const extraFull = rating - fullStars >= 0.75 ? 1 : 0;
  const totalFull = fullStars + extraFull;

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[...Array(5)].map((_, i) => {
          if (i < totalFull) {
            // Full star
            return (
              <Star
                key={i}
                size={size}
                className="text-yellow-400 fill-yellow-400"
              />
            );
          }

          if (i === fullStars && hasHalf) {
            // Half star
            return (
              <div key={i} className="relative" style={{ width: size, height: size }}>
                <Star
                  size={size}
                  className="absolute top-0 left-0 text-gray-300 fill-gray-300"
                />
                <div className="absolute top-0 left-0 overflow-hidden" style={{ width: size / 2 }}>
                  <Star
                    size={size}
                    className="text-yellow-400 fill-yellow-400"
                  />
                </div>
              </div>
            );
          }

          // Empty star
          return (
            <Star
              key={i}
              size={size}
              className="text-gray-300 fill-gray-300"
            />
          );
        })}
      </div>

      {showCount && (
        <span className="text-sm text-gray-500 ml-1">
          ({count} {count === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  );
}
