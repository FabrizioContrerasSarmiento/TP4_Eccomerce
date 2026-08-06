"use client";

import { useUser } from "@/context/UserContext";
import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const { activeUser } = useUser();

  const syncFavorites = async (user) => {
    try {
      // Obtener favoritos guardados en Mongo
      const response = await fetch(`/api/users/${user.id}/favorites`);
      const data = await response.json();

      const dbFavorites = data.favorites.map((product) => ({
        id: product._id,
        name: product.name,
        image: product.image,
        price: product.price,
        description: product.description,
      }));

      // Combinar favoritos temporales + Mongo
      const mergedFavorites = [...favorites, ...dbFavorites];

      // Eliminar duplicados
      const uniqueFavorites = mergedFavorites.filter(
        (favorite, index, self) =>
          index === self.findIndex((item) => item.id === favorite.id),
      );

      // Guardar en Mongo
      await fetch(`/api/users/${user.id}/favorites/sync`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          favorites: uniqueFavorites.map((item) => item.id),
        }),
      });

      // Actualizar Context
      setFavorites(uniqueFavorites);
    } catch (error) {
      console.error(error);
    }
  };

  const addFavorite = async (vehicle) => {
    const exists = favorites.find((item) => item.id === vehicle.id);

    if (exists) return;

    setFavorites((prev) => [...prev, vehicle]);

    if (activeUser) {
      await fetch(`/api/users/${activeUser.id}/favorites`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId: vehicle.id,
        }),
      });
    }
  };

  const removeFavorite = async (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));

    if (activeUser) {
      await fetch(`/api/users/${activeUser.id}/favorites/${id}`, {
        method: "DELETE",
      });
    }
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        syncFavorites,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export const useFavorites = () => useContext(FavoritesContext);
