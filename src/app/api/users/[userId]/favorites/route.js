import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET(request, context) {
  try {
    await connectDB();

    const { userId } = await context.params;

    const user = await User.findById(userId).populate("favorites");

    if (!user) {
      return NextResponse.json(
        { message: "Usuario no encontrado." },
        { status: 404 },
      );
    }

    return NextResponse.json(
      {
        favorites: user.favorites,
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

export async function POST(request, context) {
  try {
    await connectDB();

    const { userId } = await context.params;
    const { productId } = await request.json();

    const user = await User.findById(userId);

    if (!user) {
      return NextResponse.json(
        { message: "Usuario no encontrado." },
        { status: 404 },
      );
    }

    const alreadyExists = user.favorites.some(
      (fav) => fav.toString() === productId,
    );

    if (!alreadyExists) {
      user.favorites.push(productId);
      await user.save();
    }

    return NextResponse.json(
      {
        message: "Favorito agregado.",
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
