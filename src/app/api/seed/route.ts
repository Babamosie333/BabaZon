import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

export async function GET() {
  try {
    await connectDB();

    // 1. Clear existing products (Optional: remove this line if you want to keep old ones)
    await Product.deleteMany({});

    // 2. Fetch sample products from FakeStoreAPI
    const response = await fetch("https://fakestoreapi.com/products");
    const data = await response.json();

    // 3. Insert into your MongoDB
    await Product.insertMany(data);

    return NextResponse.json({ 
      message: "Database Seeded Successfully!", 
      count: data.length 
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
