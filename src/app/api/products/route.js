import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const subCategory = searchParams.get('subCategory');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const sort = searchParams.get('sort') || 'newest';
    const minPrice = searchParams.get('minPrice');
    const maxPrice = searchParams.get('maxPrice');

    const filter = {};

    if (category && category !== 'all') {
      filter.category = category;
    }

    if (subCategory && subCategory !== 'all') {
      filter.subCategory = {
        $regex: new RegExp(`^${escapeRegex(subCategory.trim())}$`, 'i'),
      };
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { name: { $regex: searchRegex } },
        { description: { $regex: searchRegex } },
        { subCategory: { $regex: searchRegex } },
      ];
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    const min = minPrice !== null && minPrice !== '' ? Number(minPrice) : null;
    const max = maxPrice !== null && maxPrice !== '' ? Number(maxPrice) : null;
    if ((min !== null && !Number.isNaN(min)) || (max !== null && !Number.isNaN(max))) {
      filter.price = {};
      if (min !== null && !Number.isNaN(min)) {
        filter.price.$gte = min;
      }
      if (max !== null && !Number.isNaN(max)) {
        filter.price.$lte = max;
      }
    }

    const sortMap = {
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      rating: { rating: -1, numReviews: -1 },
      newest: { createdAt: -1 },
    };
    const sortOption = sortMap[sort] || sortMap.newest;

    const products = await Product.find(filter).sort(sortOption).lean();

    return NextResponse.json({ success: true, products }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch products' },
      { status: 500 }
    );
  }
}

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

    const { name, description, price, category, subCategory } = body;

    const missingFields = [];
    if (!name || !String(name).trim()) missingFields.push('name');
    if (!description || !String(description).trim()) missingFields.push('description');
    if (price === undefined || price === null || price === '' || Number.isNaN(Number(price))) {
      missingFields.push('price');
    }
    if (!category || !String(category).trim()) missingFields.push('category');
    if (!subCategory || !String(subCategory).trim()) missingFields.push('subCategory');

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Missing or invalid required fields: ${missingFields.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const product = await Product.create(body);

    return NextResponse.json({ success: true, product }, { status: 201 });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create product' },
      { status: 500 }
    );
  }
}
