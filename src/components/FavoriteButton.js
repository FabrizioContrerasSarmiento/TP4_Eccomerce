"use client";

import { useFavorites } from "@/context/FavoritesContext";

export default function FavoriteButton({ product }) {
  const { addFavorite, isFavorite } = useFavorites();

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();

        addFavorite({
          id: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          description: product.description,
        });
      }}
      className="flex items-center gap-3 text-red-400 uppercase tracking-[0.2em] transition hover:text-red-300 cursor-pointer"
    >
      {isFavorite(product._id) ? "❤️ Added" : "♡ Add To Favorites"}
    </button>
  );
}
