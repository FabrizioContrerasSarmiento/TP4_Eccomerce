import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function PUT(request, context) {
  try {
    await connectDB();

    const { userId } = await context.params;
    const { favorites } = await request.json();

    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { message: "Usuario no encontrado." },
        { status: 404 },
      );
    }

    user.favorites = favorites;

    await user.save();

    return NextResponse.json(
      {
        message: "Favoritos sincronizados.",
      },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      { message: "Error interno del servidor." },
      { status: 500 },
    );
  }
}
