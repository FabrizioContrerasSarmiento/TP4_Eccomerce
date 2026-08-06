import { connectDB } from "@/lib/mongodb";
import Order from "@/models/Order";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  try {
    await connectDB();

    const { id } = await params; // Next.js 16

    console.log("ID recibido:", id);

    const deletedOrder = await Order.findByIdAndDelete(id);

    if (!deletedOrder) {
      return NextResponse.json(
        { message: "Orden no encontrada" },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Orden eliminada correctamente",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("DELETE ORDER ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: error.message,
      },
      { status: 500 },
    );
  }
}
