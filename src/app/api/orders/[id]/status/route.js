import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";

export async function PUT(request, context) {
  try {
    await connectDB();

    const { id } = await context.params;
    const { status } = await request.json();

    const validStatus = [
      "Pending",
      "Processing",
      "Shipped",
      "Delivered",
      "Cancelled",
    ];

    if (!validStatus.includes(status)) {
      return NextResponse.json(
        {
          message: "Estado inválido.",
        },
        {
          status: 400,
        },
      );
    }

    const order = await Order.findByIdAndUpdate(id, { status }, { new: true });

    if (!order) {
      return NextResponse.json(
        {
          message: "Orden no encontrada.",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        message: "Estado actualizado.",
        order,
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
