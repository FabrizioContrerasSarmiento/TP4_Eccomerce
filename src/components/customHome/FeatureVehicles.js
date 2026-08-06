"use client";

import { useFavorites } from "@/context/FavoritesContext";
import Link from "next/link";
import Image from "next/image";

export default function FeaturedVehicles({ products }) {
  const { addFavorite, isFavorite } = useFavorites();

  const featuredProducts = products.filter(
    (product, index, self) =>
      index ===
      self.findIndex(
        (p) =>
          p.name.split(" ").slice(0, 2).join(" ") ===
          product.name.split(" ").slice(0, 2).join(" "),
      ),
  );

  return (
    <section className="mx-auto w-full max-w-[1700px] px-8 xl:px-10 pb-10">
      <div className="space-y-24">
        {featuredProducts.map((product, index) => (
          <div
            key={product._id}
            className="relative flex min-h-[60vh] lg:h-[80vh] items-center overflow-hidden z-10 py-5 "
          >
            <div className="absolute left-0 top-1/2 -translate-y-1/2 font-orbitron text-[5rem] sm:text-[8rem] lg:text-[15rem] font-black uppercase text-cyan-500/[0.03] blur-[2px] whitespace-nowrap pointer-events-none select-none">
              {product.name.split(" ")[0]}
            </div>

            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 car-glow" />

            <div
              className={`
    relative z-10 grid lg:grid-cols-12 gap-10 items-center w-full
    ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}
  `}
            >
              <div
                className={`
    lg:col-span-7
    ${index % 2 === 1 ? "lg:col-start-6" : ""}
  `}
              >
                <Image
                  src={`/images/products/${product.image}`}
                  alt={product.name}
                  width={1000}
                  height={600}
                  className="rounded-[2em] w-full object-contain vehicle-image"
                />
              </div>

              <div
                className={`
    lg:col-span-5
    ${index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""}
  `}
              >
                <p className="font-orbitron text-cyan-400 glow-cyan tracking-[0.6em] text-sm uppercase">
                  Quantum Series
                </p>

                <h2 className="font-orbitron text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-none mt-6 text-white glow-cyan">
                  {product.name}
                </h2>

                <div className="glow-box mt-8 mb-8 h-[2px] w-40 rounded-full" />

                <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
                  {product.description}
                </p>

                <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:gap-8">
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
                      ${product.price.toLocaleString("es-AR")}
                    </p>
                  </div>
                </div>
                <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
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
                    className="flex items-center text-[0.9em] gap-2 text-red-400 uppercase tracking-[0.2em] transition hover:text-red-300 cursor-pointer"
                  >
                    {isFavorite(product._id)
                      ? "❤️ Added"
                      : "♡ Add To Favorites"}
                  </button>

                  <div className="glow-border">
                    <Link
                      href={`/product/${product._id}`}
                      className="uppercase tracking-[0.2em] text-cyan-300"
                    >
                      Configure Vehicle
                      <span className="arrow">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
