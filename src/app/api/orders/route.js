import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';

export async function GET() {
  try {
    await connectDB();
    const orders = await Order.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, orders }, { status: 200 });
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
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

    const { customerName, email, phone, address, items, totalAmount, status } = body;

    if (
      !customerName ||
      !email ||
      !phone ||
      !address ||
      !Array.isArray(items) ||
      items.length === 0 ||
      totalAmount === undefined ||
      totalAmount === null ||
      Number.isNaN(Number(totalAmount))
    ) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Missing required fields: customerName, email, phone, address, non-empty items array, and totalAmount are required',
        },
        { status: 400 }
      );
    }

    const mappedItems = items.map((item) => {
      const rawId = item.id || item.productId;
      return {
        productId: mongoose.Types.ObjectId.isValid(rawId) ? rawId : undefined,
        name: item.name,
        quantity: Number(item.quantity),
        price: Number(item.price),
      };
    });

    const orderData = {
      customerName,
      email,
      phone,
      address,
      items: mappedItems,
      totalAmount: Number(totalAmount),
    };

    if (status) {
      orderData.status = status;
    }

    const order = new Order(orderData);
    await order.save();

    // Safely decrement product stock for items with valid productIds
    for (const item of mappedItems) {
      if (item.productId && item.quantity > 0) {
        try {
          await Product.findByIdAndUpdate(item.productId, {
            $inc: { stock: -item.quantity },
          });
        } catch (stockError) {
          console.warn(
            `Could not decrement stock for product ${item.productId}:`,
            stockError.message
          );
        }
      }
    }

    return NextResponse.json({ success: true, order }, { status: 201 });
  } catch (error) {
    if (error.name === 'ValidationError' || error.name === 'CastError') {
      return NextResponse.json(
        { success: false, error: error.message },
        { status: 400 }
      );
    }
    console.error('Error creating order:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}
