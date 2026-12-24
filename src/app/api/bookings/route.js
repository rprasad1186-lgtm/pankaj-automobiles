import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';

export async function GET() {
  try {
    await connectDB();

    const bookings = await Booking.find({}).sort({ createdAt: -1 }).lean();

    return NextResponse.json({ success: true, bookings }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to fetch bookings' },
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

    const {
      customerName,
      email,
      phone,
      serviceId,
      serviceName,
      vehicleType,
      vehicleNumber,
      preferredDate,
      preferredTime,
    } = body;

    const missingFields = [];
    if (!customerName || !String(customerName).trim()) missingFields.push('customerName');
    if (!email || !String(email).trim()) missingFields.push('email');
    if (!phone || !String(phone).trim()) missingFields.push('phone');
    if (!serviceName || !String(serviceName).trim()) missingFields.push('serviceName');
    if (!vehicleType || !String(vehicleType).trim()) missingFields.push('vehicleType');
    if (!vehicleNumber || !String(vehicleNumber).trim()) missingFields.push('vehicleNumber');
    if (!preferredDate || !String(preferredDate).trim()) missingFields.push('preferredDate');
    if (!preferredTime || !String(preferredTime).trim()) missingFields.push('preferredTime');

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Missing or invalid required fields: ${missingFields.join(', ')}`,
        },
        { status: 400 }
      );
    }

    const bookingData = { ...body };
    if (!serviceId) {
      delete bookingData.serviceId;
    } else if (!mongoose.Types.ObjectId.isValid(serviceId)) {
      return NextResponse.json(
        { success: false, error: 'Invalid serviceId' },
        { status: 400 }
      );
    }

    const parsedDate = new Date(preferredDate);
    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { success: false, error: 'Invalid preferredDate format' },
        { status: 400 }
      );
    }

    const booking = await Booking.create(bookingData);

    return NextResponse.json({ success: true, booking }, { status: 201 });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create booking' },
      { status: 500 }
    );
  }
}
