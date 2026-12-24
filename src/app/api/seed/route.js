import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import connectDB from '@/lib/mongodb';
import Product from '@/models/Product';
import Service from '@/models/Service';
import Admin from '@/models/Admin';

const seedProducts = [
  // 8 Daily-Use Products
  {
    name: 'LED Flashlight Umbrella',
    description:
      'Windproof reverse-folding umbrella with a built-in rotatable LED flashlight in the ergonomic handle and reflective safety trim for rainy nights.',
    price: 699,
    originalPrice: 1199,
    category: 'daily',
    subCategory: 'umbrellas',
    images: [],
    stock: 35,
    rating: 4.8,
    numReviews: 2,
    reviews: [
      {
        user: 'Aarav Sharma',
        comment: 'Super useful during monsoon evenings. The handle light is surprisingly bright!',
        rating: 5,
      },
      {
        user: 'Priya Nair',
        comment: 'Sturdy ribs and dries quickly. Great value for the price.',
        rating: 4.5,
      },
    ],
    featured: true,
  },
  {
    name: 'High-Speed RC Racing Car',
    description:
      '2.4GHz remote-controlled drift racing car with rechargeable battery, shock-absorbing suspension, and bright underglow LEDs for indoor and outdoor fun.',
    price: 1299,
    originalPrice: 1999,
    category: 'daily',
    subCategory: 'toys',
    images: [],
    stock: 22,
    rating: 4.7,
    numReviews: 2,
    reviews: [
      {
        user: 'Rohan Verma',
        comment: 'Bought this for my nephew and he loves it. Fast and responsive controls.',
        rating: 5,
      },
      {
        user: 'Sneha Gupta',
        comment: 'Good battery backup and durable bumper against wall hits.',
        rating: 4.5,
      },
    ],
    featured: true,
  },
  {
    name: 'Foldable Travel Umbrella',
    description:
      'Ultra-compact 3-fold umbrella with UV-blocking black coating, automatic one-click open/close button, and waterproof travel sleeve.',
    price: 449,
    originalPrice: 799,
    category: 'daily',
    subCategory: 'umbrellas',
    images: [],
    stock: 50,
    rating: 4.4,
    numReviews: 2,
    reviews: [
      {
        user: 'Meera Iyer',
        comment: 'Fits easily in my office tote bag. Works well in both sun and rain.',
        rating: 4.5,
      },
      {
        user: 'Karan Mehta',
        comment: 'Auto open/close button is smooth and convenient.',
        rating: 4.3,
      },
    ],
    featured: false,
  },
  {
    name: 'Trendy Polarized Sunglasses',
    description:
      'Lightweight UV400 polarized sunglasses with scratch-resistant lenses and matte-finish frame, ideal for daily commuting and sunny drives.',
    price: 549,
    originalPrice: 999,
    category: 'daily',
    subCategory: 'trending',
    images: [],
    stock: 40,
    rating: 4.6,
    numReviews: 2,
    reviews: [
      {
        user: 'Vikram Singh',
        comment: 'Cuts glare nicely while driving in the afternoon.',
        rating: 5,
      },
      {
        user: 'Ananya Roy',
        comment: 'Stylish look and very comfortable on the nose bridge.',
        rating: 4.2,
      },
    ],
    featured: true,
  },
  {
    name: 'Mini Portable Desk Fan',
    description:
      'Whisper-quiet USB-C rechargeable desk fan with 3 speed modes, 180-degree tilt adjustment, and up to 8 hours of cordless cooling.',
    price: 599,
    originalPrice: 899,
    category: 'daily',
    subCategory: 'gadgets',
    images: [],
    stock: 28,
    rating: 4.5,
    numReviews: 2,
    reviews: [
      {
        user: 'Deepak Joshi',
        comment: 'Very quiet at speed 1 and 2. Great for my study table.',
        rating: 4.5,
      },
      {
        user: 'Neha Kulkarni',
        comment: 'Compact and charges quickly with my phone charger.',
        rating: 4.5,
      },
    ],
    featured: false,
  },
  {
    name: 'Magic Magnetic Building Blocks',
    description:
      '42-piece colorful magnetic tiles and rods set that sparks creativity, spatial thinking, and hours of screen-free STEM play for kids.',
    price: 899,
    originalPrice: 1499,
    category: 'daily',
    subCategory: 'toys',
    images: [],
    stock: 18,
    rating: 4.9,
    numReviews: 2,
    reviews: [
      {
        user: 'Pooja Deshmukh',
        comment: 'Strong magnets and smooth rounded edges. Safe for my 5-year-old.',
        rating: 5,
      },
      {
        user: 'Siddharth Rao',
        comment: 'Great quality plastic and bright colors.',
        rating: 4.8,
      },
    ],
    featured: false,
  },
  {
    name: 'Smart Water Bottle with LED Temp',
    description:
      '500ml double-wall stainless steel insulated flask featuring a touch-sensitive LED temperature display cap that keeps drinks hot or cold for 12 hours.',
    price: 499,
    originalPrice: 849,
    category: 'daily',
    subCategory: 'trending',
    images: [],
    stock: 45,
    rating: 4.6,
    numReviews: 2,
    reviews: [
      {
        user: 'Rahul Kapoor',
        comment: 'Temperature display is accurate and the bottle does not leak.',
        rating: 4.5,
      },
      {
        user: 'Ishita Sen',
        comment: 'Sleek matte black finish. Keeps tea hot all morning.',
        rating: 4.7,
      },
    ],
    featured: true,
  },
  {
    name: 'Desk Phone & Tablet Stand',
    description:
      'Foldable aluminum alloy stand with adjustable height and viewing angle, anti-slip silicone pads, and charging cable pass-through.',
    price: 349,
    originalPrice: 599,
    category: 'daily',
    subCategory: 'accessories',
    images: [],
    stock: 60,
    rating: 4.5,
    numReviews: 2,
    reviews: [
      {
        user: 'Arjun Malhotra',
        comment: 'Holds my iPad firmly without wobbling during video calls.',
        rating: 4.5,
      },
      {
        user: 'Divya Menon',
        comment: 'Compact when folded and sturdy metal build.',
        rating: 4.5,
      },
    ],
    featured: false,
  },

  // 4 Automobile Products
  {
    name: 'Universal Car Phone Mount',
    description:
      '360-degree rotating dashboard and windshield phone holder with strong suction cup, telescopic arm, and one-touch release lock.',
    price: 499,
    originalPrice: 899,
    category: 'automobile',
    subCategory: 'accessories',
    images: [],
    stock: 42,
    rating: 4.7,
    numReviews: 2,
    reviews: [
      {
        user: 'Manish Tiwari',
        comment: 'Stays rock solid even on bumpy roads. Fits my large phone easily.',
        rating: 5,
      },
      {
        user: 'Suresh Pillai',
        comment: 'Easy one-hand operation while parked.',
        rating: 4.4,
      },
    ],
    featured: true,
  },
  {
    name: 'Microfiber Car Cleaning Kit',
    description:
      '5-piece detailing set including plush wash mitt, ultra-absorbent drying towel, interior duster, and rim brush for swirl-free shine.',
    price: 649,
    originalPrice: 1099,
    category: 'automobile',
    subCategory: 'care',
    images: [],
    stock: 30,
    rating: 4.6,
    numReviews: 2,
    reviews: [
      {
        user: 'Gaurav Bansal',
        comment: 'The drying towel absorbs water in a single pass without streaks.',
        rating: 4.5,
      },
      {
        user: 'Nitin Agarwal',
        comment: 'Complete kit for weekend car and bike washes.',
        rating: 4.7,
      },
    ],
    featured: false,
  },
  {
    name: 'LED Headlight Bulb Set',
    description:
      'High-brightness 6000K cool white H4 LED headlight bulbs with aluminum heatsink cooling fan, IP67 waterproofing, and plug-and-play installation.',
    price: 1499,
    originalPrice: 2499,
    category: 'automobile',
    subCategory: 'lighting',
    images: [],
    stock: 20,
    rating: 4.8,
    numReviews: 2,
    reviews: [
      {
        user: 'Harish Chauhan',
        comment: 'Massive improvement in night highway visibility with clean cutoff.',
        rating: 5,
      },
      {
        user: 'Prashant Yadav',
        comment: 'Installed in 15 minutes on my hatchback. Works great.',
        rating: 4.6,
      },
    ],
    featured: true,
  },
  {
    name: 'Heavy-Duty Bike Lock',
    description:
      'Braided hardened steel cable and U-shackle anti-theft lock with weatherproof PVC coating, dust cover keyhole, and 2 laser-cut keys.',
    price: 799,
    originalPrice: 1299,
    category: 'automobile',
    subCategory: 'security',
    images: [],
    stock: 25,
    rating: 4.5,
    numReviews: 2,
    reviews: [
      {
        user: 'Vivek Reddy',
        comment: 'Thick steel cable and smooth lock cylinder. Gives peace of mind.',
        rating: 4.5,
      },
      {
        user: 'Amitabh Das',
        comment: 'PVC coating prevents scratches on my bike frame.',
        rating: 4.5,
      },
    ],
    featured: false,
  },
];

const seedServices = [
  {
    name: 'Express Foam Car Wash',
    description:
      'High-pressure snow foam exterior wash, underbody rinse, wheel arch cleaning, microfiber hand drying, and tire dressing for a spotless shine.',
    price: 299,
    duration: '30 mins',
    serviceType: 'car-wash',
    images: [],
    rating: 4.8,
    numReviews: 2,
    reviews: [
      {
        user: 'Rakesh Sharma',
        comment: 'Quick and thorough foam wash. My car looked brand new in half an hour.',
        rating: 5,
      },
      {
        user: 'Anjali Verma',
        comment: 'Very neat drying with clean microfiber towels, no water spots left.',
        rating: 4.6,
      },
    ],
    featured: true,
  },
  {
    name: 'Complete Interior & Exterior Detailing',
    description:
      'Deep interior vacuuming, dashboard and upholstery conditioning, stain removal, exterior clay bar treatment, and protective wax polish.',
    price: 999,
    duration: '2 hours',
    serviceType: 'car-wash',
    images: [],
    rating: 4.7,
    numReviews: 2,
    reviews: [
      {
        user: 'Kunal Deshmukh',
        comment: 'Got rid of stubborn coffee stains on the seats and restored the gloss.',
        rating: 4.8,
      },
      {
        user: 'Swati Nair',
        comment: 'Worth every rupee. The cabin smells fresh and feels spotless.',
        rating: 4.6,
      },
    ],
    featured: false,
  },
  {
    name: 'Periodic Car Service & Oil Change',
    description:
      'Comprehensive scheduled maintenance including synthetic engine oil replacement, oil and air filter change, coolant top-up, and 25-point safety inspection.',
    price: 1499,
    duration: '2-3 hours',
    serviceType: 'car-repair',
    images: [],
    rating: 4.9,
    numReviews: 2,
    reviews: [
      {
        user: 'Sanjay Mehta',
        comment: 'Transparent pricing and genuine oil filters used. Engine runs much smoother now.',
        rating: 5,
      },
      {
        user: 'Deepak Kulkarni',
        comment: 'Delivered on time with a clear inspection checklist.',
        rating: 4.8,
      },
    ],
    featured: true,
  },
  {
    name: 'Car AC & Brake Inspection',
    description:
      'Complete AC cooling check, cabin filter cleaning, refrigerant pressure test, plus brake pad, rotor, and brake fluid inspection for safe driving.',
    price: 499,
    duration: '1 hour',
    serviceType: 'car-repair',
    images: [],
    rating: 4.6,
    numReviews: 2,
    reviews: [
      {
        user: 'Nikhil Joshi',
        comment: 'AC cooling improved noticeably after the filter and vent cleaning.',
        rating: 4.7,
      },
      {
        user: 'Pooja Iyer',
        comment: 'Quick brake check before my highway trip gave great peace of mind.',
        rating: 4.5,
      },
    ],
    featured: false,
  },
  {
    name: 'Two-Wheeler Full Servicing',
    description:
      'Complete bike and scooter servicing with engine oil change, spark plug cleaning, air filter service, clutch and brake adjustment, and full wash.',
    price: 349,
    duration: '45 mins',
    serviceType: 'two-wheeler',
    images: [],
    rating: 4.8,
    numReviews: 2,
    reviews: [
      {
        user: 'Aman Gupta',
        comment: 'My scooter pickup and mileage improved right after the service.',
        rating: 5,
      },
      {
        user: 'Varun Reddy',
        comment: 'Fast turnaround and very courteous mechanics.',
        rating: 4.6,
      },
    ],
    featured: true,
  },
  {
    name: 'Bike Wash & Chain Lubrication',
    description:
      'Foam pressure wash, degreasing of drive chain and sprockets, precision chain slack adjustment, and anti-rust ceramic chain lube application.',
    price: 199,
    duration: '25 mins',
    serviceType: 'two-wheeler',
    images: [],
    rating: 4.5,
    numReviews: 2,
    reviews: [
      {
        user: 'Tarun Singh',
        comment: 'Chain noise disappeared completely. Great quick maintenance.',
        rating: 4.5,
      },
      {
        user: 'Mohit Chauhan',
        comment: 'Affordable and super clean wash without any harsh chemicals.',
        rating: 4.5,
      },
    ],
    featured: false,
  },
];

async function handleSeed(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);
    const force = searchParams.get('force') === 'true';

    const existingProductCount = await Product.countDocuments();
    const existingServiceCount = await Service.countDocuments();
    const existingAdminCount = await Admin.countDocuments();

    let adminCreated = false;
    if (existingAdminCount === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await Admin.create({
        username: 'Pankaj Admin',
        email: 'admin@pankajautomobiles.com',
        password: hashedPassword,
        role: 'admin',
      });
      adminCreated = true;
    }

    if (existingProductCount > 0 && existingServiceCount > 0 && !force) {
      return NextResponse.json(
        {
          success: true,
          message: 'Products and services already exist. Pass ?force=true to re-seed.',
          productCount: existingProductCount,
          serviceCount: existingServiceCount,
          adminCreated,
        },
        { status: 200 }
      );
    }

    let productCount = existingProductCount;
    let serviceCount = existingServiceCount;

    if (force) {
      await Promise.all([Product.deleteMany({}), Service.deleteMany({})]);
      const [insertedProducts, insertedServices] = await Promise.all([
        Product.insertMany(seedProducts),
        Service.insertMany(seedServices),
      ]);
      productCount = insertedProducts.length;
      serviceCount = insertedServices.length;
    } else {
      if (existingProductCount === 0) {
        const insertedProducts = await Product.insertMany(seedProducts);
        productCount = insertedProducts.length;
      }
      if (existingServiceCount === 0) {
        const insertedServices = await Service.insertMany(seedServices);
        serviceCount = insertedServices.length;
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Database seeded successfully',
        productCount,
        serviceCount,
        adminCreated,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to seed database' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  return handleSeed(request);
}

export async function GET(request) {
  return handleSeed(request);
}
