import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import Counter from "@/models/Counter";
import Product from "@/models/Product";
import { sendCustomerEmail, sendOwnerEmail } from "@/lib/sendEmails";

export async function GET() {
  try {
    await connectDB();

    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    return NextResponse.json({ orders }, { status: 200 });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Error interno del servidor." },
      { status: 500 },
    );
  }
}

export async function POST(request) {
  try {
    await connectDB();

    const { userId, customer, shipping, products, total } =
      await request.json();

    if (
      !userId ||
      !customer ||
      !shipping ||
      !products ||
      products.length === 0 ||
      !total
    ) {
      return NextResponse.json(
        { message: "Datos incompletos." },
        { status: 400 },
      );
    }

    const counter = await Counter.findByIdAndUpdate(
      "orderNumber",
      {
        $inc: { sequence: 1 },
      },
      {
        new: true,
        upsert: true,
        setDefaultsOnInsert: true,
      },
    );
    console.log("Counter:", counter);

    const order = await Order.create({
      user: userId,
      orderNumber: counter.sequence,
      customer,
      shipping,
      products,
      total,
    });
    console.log("Order:", order);

    for (const item of products) {
      await Product.findByIdAndUpdate(item.id, {
        $inc: {
          stock: -item.quantity,
        },
      });
    }
    await sendCustomerEmail(order);
    await sendOwnerEmail(order);

    return NextResponse.json(
      {
        message: "Orden creada correctamente.",
        order,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        message: "Error interno del servidor.",
      },
      { status: 500 },
    );
  }
}
