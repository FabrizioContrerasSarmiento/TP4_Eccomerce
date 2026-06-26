"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductCustomizer({ product }) {
  const initialColor = product.image.includes("red")
    ? "Plasma Red"
    : product.image.includes("grey")
    ? "Chrome Silver"
    : "Neon Blue";

  const initialWheel = product.image.includes("fly")
    ? "Anti-Gravity"
    : "Neon Sport";

  const [selectedColor, setSelectedColor] = useState(initialColor);

  const [selectedWheel, setSelectedWheel] = useState(initialWheel);

  const [selectedEnergy, setSelectedEnergy] = useState(
    product.customizableOptions?.energyType?.[0] || ""
  );

  const [isCartOpen, setIsCartOpen] = useState(false);

  const colorMap = {
    "Neon Blue": "blue",
    "Plasma Red": "red",
    "Chrome Silver": "grey",
  };

  const wheelMap = {
    "Neon Sport": "bajo",
    "Anti-Gravity": "fly",
  };

  const categoryMap = {
    "Hover Sedan": "sedan",
    "Cyber SUV": "suv",
    HyperSport: "hyper",
  };

  const vehicleType = categoryMap[product.categories?.[0]?.name];

  const imageName = `${colorMap[selectedColor]}-${vehicleType}-${wheelMap[selectedWheel]}.png`;

  const wheelPrice = {
    "Neon Sport": 0,
    "Anti-Gravity": 10000,
  };

  const energyPrice = {
    Electric: 0,
    Solar: 5000,
    Hydrogen: 10000,
    Fusion: 20000,
  };

  const finalPrice =
    product.price + wheelPrice[selectedWheel] + energyPrice[selectedEnergy];

  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      name: product.name,
      image: imageName,
      color: selectedColor,
      wheel: selectedWheel,
      energy: selectedEnergy,
      price: finalPrice,
      quantity: 1,
    });

    router.push("/carrito");
  };

  return (
    <div className="mx-auto max-w-[1800px] px-8">
      <div className="grid gap-16 lg:grid-cols-2 items-center">
        {/* Imagen */}
        <div>
          <div className="relative overflow-hidden rounded-[32px] border border-cyan-500/20 bg-black">
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent" />

            <Image
              src={`/images/products/${imageName}`}
              alt={product.name}
              width={1200}
              height={800}
              className="
  w-full
  h-auto
  object-cover
  transition-all
  duration-700
  hover:scale-105
"
            />
          </div>
        </div>

        {/* Panel Configuración */}
        <div className="max-w-xl">
          <p className="font-orbitron text-cyan-400 uppercase tracking-[0.5em] text-sm">
            Quantum Configurator
          </p>

          <h1 className="mt-4 font-orbitron text-5xl font-black uppercase text-white">
            {product.name}
          </h1>

          <div className="mt-6 h-px w-32 bg-cyan-500" />

          {/* Color */}
          <div className="mt-4">
            <h3 className="mb-3 font-orbitron text-cyan-300 uppercase">
              Color
            </h3>

            <div className="flex flex-wrap gap-3">
              {product.customizableOptions?.colors?.map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`
          rounded-xl
          border
          px-4
          py-2
          transition
          ${
            selectedColor === color
              ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
              : "border-white/10 bg-white/5 text-white"
          }
        `}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          {/* Llantas */}
          <div className="mt-4">
            <h3 className="mb-3 font-orbitron text-cyan-300 uppercase">
              Wheels
            </h3>

            <div className="flex flex-wrap gap-3">
              {product.customizableOptions?.wheels?.map((wheel) => (
                <button
                  key={wheel}
                  onClick={() => setSelectedWheel(wheel)}
                  className={`
          rounded-xl
          border
          px-4
          py-2
          transition
          ${
            selectedWheel === wheel
              ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
              : "border-white/10 bg-white/5 text-white"
          }
        `}
                >
                  {wheel}
                </button>
              ))}
            </div>
          </div>

          {/* Energía */}
          <div className="mt-4">
            <h3 className="mb-3 font-orbitron text-cyan-300 uppercase">
              Energy
            </h3>

            <div className="grid grid-cols-2 gap-3">
              {product.customizableOptions?.energyType?.map((energy) => (
                <button
                  key={energy}
                  onClick={() => setSelectedEnergy(energy)}
                  className={`
          rounded-xl
          border
          px-4
          py-2
          transition
          ${
            selectedEnergy === energy
              ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
              : "border-white/10 bg-white/5 text-white"
          }
        `}
                >
                  {energy}
                </button>
              ))}
            </div>
          </div>

          {/* Precio */}
          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Final Price
            </p>

            <p className="mt-2 text-5xl font-black text-cyan-400">
              ${finalPrice.toLocaleString()}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Base Price ${product.price.toLocaleString()}
            </p>

            <button
              onClick={handleAddToCart}
              className="
              mt-6
              w-full
              rounded-2xl
              border
              border-cyan-400/40
              bg-cyan-500/10
              py-4
              font-semibold
              uppercase
              tracking-[0.2em]
              text-cyan-300
              transition
              hover:bg-cyan-500/20
              hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]
            "
            >
              Add Vehicle
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
