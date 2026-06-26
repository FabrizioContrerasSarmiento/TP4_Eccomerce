"use client";

import { useFavorites } from "@/context/FavoritesContext";
import Link from "next/link";
import Image from "next/image";

export default function FeaturedVehicles({ products }) {
  const { addFavorite, isFavorite } = useFavorites();

  return (
    <section className="mx-auto max-w-7xl px-6 pb-10">
      <div className="space-y-24">
        {products.map((product, index) => (
          <div
            key={product._id}
            className="
    relative
    min-h-screen
    flex
    items-center
    overflow-hidden
    z-10
  "
          >
            <div
              className="
    absolute
    left-0
    top-1/2
    -translate-y-1/2
    font-orbitron
    text-[18rem]
    font-black
    uppercase
    text-white/[0.02]
    whitespace-nowrap
    pointer-events-none
    select-none
  "
            >
              {product.name.split(" ")[0]}
            </div>

            <div
              className="
      absolute
      left-1/2
      top-1/2
      h-[500px]
      w-[500px]
      -translate-x-1/2
      -translate-y-1/2
      rounded-full
      bg-cyan-500/10
      blur-[120px]
    "
            />

            <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-center w-full">
              <div className="lg:col-span-7">
                <Image
                  src={`/images/products/${product.image}`}
                  alt={product.name}
                  width={1000}
                  height={600}
                  className="rounded-[2em]
          w-full
          object-contain
          transition-all
          duration-700
          hover:scale-105
        "
                />
              </div>

              <div className="lg:col-span-5">
                <p className="font-orbitron text-cyan-400 tracking-[0.6em] text-sm uppercase">
                  Quantum Series
                </p>

                <h2
                  className="
          font-orbitron
          text-7xl
          font-black
          uppercase
          leading-none
          mt-6
          text-white
        "
                >
                  {product.name}
                </h2>

                <div className="h-px w-32 bg-cyan-500 mt-8 mb-8" />

                <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                  {product.description}
                </p>

                <div className="mt-10 flex gap-8">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                      Category
                    </p>

                    <p className="mt-2 text-cyan-300">
                      {product.categories?.[0]?.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                      Starting From
                    </p>

                    <p className="mt-2 text-4xl font-bold text-white">
                      ${product.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() =>
                    addFavorite({
                      id: product._id,
                      name: product.name,
                      image: product.image,
                      price: product.price,
                      description: product.description,
                    })
                  }
                  className="
    mt-8
    flex
    items-center
    gap-3
    text-red-400
    uppercase
    tracking-[0.2em]
    transition
    hover:text-red-300
  "
                >
                  {isFavorite(product._id) ? "❤️ Added" : "♡ Add To Favorites"}
                </button>

                <Link
                  href={`/product/${product._id}`}
                  className="
          mt-12
          inline-flex
          items-center
          border-b
          border-cyan-400
          pb-2
          text-cyan-300
          uppercase
          tracking-[0.3em]
          transition
          hover:text-white
        "
                >
                  Configure Vehicle →
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
