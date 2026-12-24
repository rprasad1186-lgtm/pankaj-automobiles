import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Service from '@/models/Service';

function escapeRegex(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const serviceType = searchParams.get('serviceType');
    const search = searchParams.get('search');
    const featured = searchParams.get('featured');
    const sort = searchParams.get('sort') || 'newest';

    const filter = {};

    if (serviceType && serviceType !== 'all' && serviceType.trim() !== '') {
      filter.serviceType = serviceType.trim();
    }

    if (search && search.trim()) {
      const searchRegex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { name: { $regex: searchRegex } },
        { description: { $regex: searchRegex } },
        { serviceType: { $regex: searchRegex } },
      ];
    }

    if (featured === 'true') {
      filter.featured = true;
    }

    const sortMap = {
      'price-asc': { price: 1 },
      'price-desc': { price: -1 },
      rating: { rating: -1, numReviews: -1 },
      newest: { createdAt: -1 },
    };
    const sortOption = sortMap[sort] || sortMap.newest;

    const services = await Service.find(filter).sort(sortOption).lean();

    return NextResponse.json({ success: true, services }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch services' },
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

    const { name, description, price, serviceType } = body;

    const missingFields = [];
    if (!name || !String(name).trim()) missingFields.push('name');
    if (!description || !String(description).trim()) missingFields.push('description');
    if (price === undefined || price === null || price === '' || Number.isNaN(Number(price))) {
      missingFields.push('price');
    }
    if (!serviceType || !String(serviceType).trim()) missingFields.push('serviceType');

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Missing or invalid required fields: ${missingFields.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const service = await Service.create(body);

    return NextResponse.json({ success: true, service }, { status: 201 });
  } catch (error) {
    if (error.name === 'ValidationError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create service' },
      { status: 500 }
    );
  }
}
