"use client";

import Image from "next/image";
import Link from "next/link";
import { useFavorites } from "@/context/FavoritesContext";

export default function FavoritosPage() {
  const { favorites, removeFavorite } = useFavorites();

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <p className="font-orbitron text-cyan-400 tracking-[0.5em] uppercase">
          Quantum Collection
        </p>

        <h1 className="mt-4 font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase">
          Favorites
        </h1>

        {favorites.length === 0 ? (
          <div className="mt-20 rounded-[32px] border border-cyan-500/20 bg-slate-950 p-16 text-center">
            <h2 className="font-orbitron text-4xl font-black uppercase text-white">
              No Favorites Yet
            </h2>

            <p className="mt-6 text-lg text-slate-400">
              You haven&apos;t added any vehicles to your favorites collection.
            </p>

            <Link
              href="/categories"
              className="mt-10 inline-flex rounded-2xl border border-cyan-400/40 bg-cyan-500/10 px-8 py-4 font-orbitron uppercase tracking-[0.2em] text-cyan-300 transition hover:bg-cyan-500/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              Explore Vehicles
            </Link>
          </div>
        ) : (
          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {favorites.map((vehicle) => (
              <div
                key={vehicle.id}
                className="rounded-[32px] border border-cyan-500/20 bg-slate-950 overflow-hidden"
              >
                <Image
                  src={`/images/products/${vehicle.image}`}
                  alt={vehicle.name}
                  width={800}
                  height={500}
                  className="w-full"
                />

                <div className="p-6">
                  <h2 className="font-orbitron text-3xl text-white">
                    {vehicle.name}
                  </h2>

                  <p className="mt-3 text-slate-400">{vehicle.description}</p>

                  <p className="mt-6 text-2xl text-cyan-400">
                    ${vehicle.price.toLocaleString()}
                  </p>

                  <div className="mt-6 flex gap-3">
                    <Link
                      href={`/product/${vehicle.id}`}
                      className="rounded-xl border border-cyan-400/30 px-4 py-2 text-cyan-300"
                    >
                      View Vehicle
                    </Link>

                    <button
                      onClick={() => removeFavorite(vehicle.id)}
                      className="rounded-xl border border-red-500/30 px-4 py-2 text-red-400"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
