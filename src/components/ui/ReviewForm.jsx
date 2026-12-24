'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { Star, Loader2, Send } from 'lucide-react';

const RATING_LABELS = {
  1: 'Poor',
  2: 'Fair',
  3: 'Good',
  4: 'Very Good',
  5: 'Excellent',
};

export default function ReviewForm({ type, targetId, onReviewAdded }) {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [user, setUser] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activeRating = hoverRating || rating;
  const isService = type === 'service';

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user.trim()) {
      toast.error('Please enter your name.');
      return;
    }

    if (!comment.trim()) {
      toast.error('Please write a review comment.');
      return;
    }

    if (rating < 1 || rating > 5) {
      toast.error('Please select a rating between 1 and 5 stars.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type,
          targetId,
          user: user.trim(),
          rating,
          comment: comment.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || data.message || 'Failed to submit review');
      }

      toast.success('Thank you for your review!');
      setUser('');
      setComment('');
      setRating(5);
      setHoverRating(0);

      if (typeof onReviewAdded === 'function' && data.item) {
        onReviewAdded(data.item);
      }
    } catch (err) {
      toast.error(err.message || 'Unable to submit review. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 sm:p-6"
    >
      <h3 className="text-base font-bold text-slate-900">Write a Review</h3>
      <p className="mt-1 text-xs text-slate-500">
        Share your experience to help other customers.
      </p>

      {/* Interactive Star Selector */}
      <div className="mt-4">
        <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
          Your Rating
        </label>
        <div className="mt-2 flex items-center gap-3">
          <div
            className="flex items-center gap-1"
            onMouseLeave={() => setHoverRating(0)}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                aria-label={`Rate ${star} out of 5 stars`}
                className="rounded-md p-0.5 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
              >
                <Star
                  className={`h-6 w-6 transition-colors ${
                    star <= activeRating
                      ? 'fill-amber-400 text-amber-400'
                      : 'fill-slate-200 text-slate-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <span className="text-sm font-medium text-slate-700">
            {RATING_LABELS[activeRating]} ({activeRating}/5)
          </span>
        </div>
      </div>

      {/* Reviewer Name */}
      <div className="mt-4">
        <label
          htmlFor={`review-user-${targetId}`}
          className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
        >
          Your Name
        </label>
        <input
          id={`review-user-${targetId}`}
          type="text"
          value={user}
          onChange={(e) => setUser(e.target.value)}
          placeholder="Enter your name"
          required
          disabled={submitting}
          className={`mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:opacity-60 ${
            isService
              ? 'focus:border-amber-500 focus:ring-amber-500/20'
              : 'focus:border-indigo-500 focus:ring-indigo-500/20'
          }`}
        />
      </div>

      {/* Review Comment */}
      <div className="mt-4">
        <label
          htmlFor={`review-comment-${targetId}`}
          className="block text-xs font-semibold uppercase tracking-wide text-slate-600"
        >
          Your Review
        </label>
        <textarea
          id={`review-comment-${targetId}`}
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="What did you like or dislike?"
          required
          disabled={submitting}
          className={`mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 disabled:opacity-60 ${
            isService
              ? 'focus:border-amber-500 focus:ring-amber-500/20'
              : 'focus:border-indigo-500 focus:ring-indigo-500/20'
          }`}
        />
      </div>

      <div className="mt-4 flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition disabled:cursor-not-allowed disabled:opacity-60 ${
            isService
              ? 'bg-amber-600 hover:bg-amber-700'
              : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Review
            </>
          )}
        </button>
      </div>
    </form>
  );
}
