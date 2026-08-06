import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function GET(request, context) {
  try {
    await connectDB();

    const { userId } = await context.params;

    const orders = await Order.find({
      user: userId,
    }).sort({ createdAt: -1 });

    return NextResponse.json(
      {
        orders,
      },
      {
        status: 200,
      },
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Error interno del servidor.",
      },
      {
        status: 500,
      },
    );
  }
}
