import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import Service from '@/models/Service';

export async function POST(request) {
  try {
    await connectDB();

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: 'Invalid JSON request body' },
        { status: 400 }
      );
    }

    const { type, targetId, user, rating, comment } = body || {};

    if (type !== 'product' && type !== 'service') {
      return NextResponse.json(
        { success: false, error: 'Type must be either "product" or "service"' },
        { status: 400 }
      );
    }

    if (!targetId || !mongoose.Types.ObjectId.isValid(targetId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid target ID' },
        { status: 400 }
      );
    }

    if (typeof user !== 'string' || !user.trim()) {
      return NextResponse.json(
        { success: false, error: 'Reviewer name is required' },
        { status: 400 }
      );
    }

    if (typeof comment !== 'string' || !comment.trim()) {
      return NextResponse.json(
        { success: false, error: 'Review comment is required' },
        { status: 400 }
      );
    }

    const numericRating = Number(rating);
    if (!Number.isFinite(numericRating) || numericRating < 1 || numericRating > 5) {
      return NextResponse.json(
        { success: false, error: 'Rating must be between 1 and 5' },
        { status: 400 }
      );
    }

    const Model = type === 'product' ? Product : Service;
    const doc = await Model.findById(targetId);

    if (!doc) {
      return NextResponse.json(
        {
          success: false,
          error: `${type === 'product' ? 'Product' : 'Service'} not found`,
        },
        { status: 404 }
      );
    }

    doc.reviews.push({
      user: user.trim(),
      comment: comment.trim(),
      rating: numericRating,
      date: new Date(),
    });

    doc.numReviews = doc.reviews.length;
    doc.rating = Number(
      (
        doc.reviews.reduce((sum, r) => sum + r.rating, 0) / doc.reviews.length
      ).toFixed(1)
    );

    await doc.save();

    return NextResponse.json({ success: true, item: doc }, { status: 201 });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to submit review' },
      { status: 500 }
    );
  }
}
