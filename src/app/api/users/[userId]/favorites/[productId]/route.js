import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function DELETE(request, context) {
  try {
    await connectDB();

    const { userId, productId } = await context.params;

    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { message: "Usuario no encontrado." },
        { status: 404 },
      );
    }

    user.favorites = user.favorites.filter(
      (fav) => fav.toString() !== productId,
    );

    await user.save();

    return NextResponse.json(
      {
        message: "Favorito eliminado.",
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
