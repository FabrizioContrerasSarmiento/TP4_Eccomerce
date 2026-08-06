"use client";

import { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

export default function ProductCustomizer({ product }) {
  const initialWheel = product.image.includes("fly")
    ? "Anti-Gravity"
    : "Neon Sport";

  const [selectedWheel, setSelectedWheel] = useState(initialWheel);

  const [selectedEnergy, setSelectedEnergy] = useState(
    product.customizableOptions?.energyType?.[0] || "",
  );

  const [selectedInterior, setSelectedInterior] = useState("Standard");

  const interiorPrice = {
    Standard: 0,
    Premium: 8000,
    "Carbon Luxury": 15000,
  };

  const [selectedDashboard, setSelectedDashboard] = useState("Tablero Clasico");

  const dashboardPrice = {
    "Tablero Clasico": 0,
    "Tablero Digital": 4000,
    "Tablero Quantum AI": 8000,
  };

  const [preview, setPreview] = useState("exterior");

  const motorImages = {
    Electric: "motorElectrico.png",
    Solar: "motorSolar.png",
    Hydrogen: "motorHidrogeno.png",
    Fusion: "motorFusion.png",
  };

  const interiorImages = {
    Standard: "interiorStandard.png",
    Premium: "interiorPremium.png",
    "Carbon Luxury": "interiorCarbon.png",
  };

  const dashboardImages = {
    "Tablero Clasico": "tableroClasico.png",
    "Tablero Digital": "tableroDigital.png",
    "Tablero Quantum AI": "tableroAi.png",
  };

  const [isCartOpen, setIsCartOpen] = useState(false);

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

  const imageName =
    selectedWheel === "Anti-Gravity"
      ? product.image.replace("bajo", "fly")
      : product.image.replace("fly", "bajo");

  const previewImage = {
    exterior: `/images/products/${imageName}`,
    motor: `/images/motor/${motorImages[selectedEnergy]}`,
    interior: `/images/asientos/${interiorImages[selectedInterior]}`,
    dashboard: `/images/tablero/${dashboardImages[selectedDashboard]}`,
  }[preview];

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
    product.price +
    wheelPrice[selectedWheel] +
    energyPrice[selectedEnergy] +
    interiorPrice[selectedInterior] +
    dashboardPrice[selectedDashboard];

  const { addToCart } = useCart();
  const router = useRouter();

  const handleAddToCart = () => {
    addToCart({
      id: product._id,
      productId: product._id,
      name: product.name,
      image: imageName,
      wheel: selectedWheel,
      energy: selectedEnergy,
      interior: selectedInterior,
      dashboard: selectedDashboard,
      price: finalPrice,
      quantity: 1,
    });

    router.push("/carrito");
  };

  return (
    <div className="mx-auto max-w-[1800px] px-8">
      <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-20 items-start">
        <div className="lg:sticky lg:top-24 self-start">
          <button
            onClick={() => router.back()}
            className="    mb-8  inline-flex  items-center  gap-2  rounded-xl  border  border-cyan-400/40  bg-cyan-500/10  px-5  py-2.5 font-orbitron   text-sm  uppercase  tracking-[0.3em]  text-cyan-300  backdrop-blur-md  transition-all  duration-300  hover:border-cyan-400  hover:bg-cyan-500/20  hover:text-cyan-200  hover:shadow-[0_0_20px_rgba(34,211,238,0.4)] "
          >
            ← Back
          </button>

          <p className="font-orbitron text-cyan-400 uppercase tracking-[0.5em] text-sm">
            Quantum Configurator
          </p>

          <h1 className="mt-4 font-orbitron text-5xl font-black uppercase text-white">
            {product.name}
          </h1>

          <p className="mt-6 text-slate-400 leading-relaxed">
            {product.description}
          </p>

          {/* BOTONES DE PREVIEW */}
          <div className="mt-8 mb-6 flex gap-3">
            {[
              { id: "exterior", label: "01 Exterior" },
              { id: "motor", label: "02 Motor" },
              { id: "interior", label: "03 Interior" },
              { id: "dashboard", label: "04 Dashboard" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setPreview(item.id)}
                className={`rounded-full px-4 py-2 transition cursor-pointer
        ${
          preview === item.id
            ? "border border-cyan-400 bg-cyan-500/10 text-cyan-300"
            : "border border-white/10 text-slate-500 "
        }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* IMAGEN */}
          <div className="mt-10 relative overflow-hidden rounded-[32px] border border-cyan-500/20 bg-black">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-transparent" />

            <Image
              src={previewImage}
              alt={product.name}
              width={1200}
              height={800}
              className="  w-full  h-auto  object-cover  transition-all  duration-700  hover:scale-105  "
            />

            <div className="mt-5 grid grid-cols-4 gap-4">
              {/* Exterior */}
              <button
                onClick={() => setPreview("exterior")}
                className={`  overflow-hidden  rounded-2xl  border-2  transition-all
      ${
        preview === "exterior"
          ? "border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.4)]"
          : "border-white/10 hover:border-cyan-400/40"
      }
    `}
              >
                <Image
                  src={`/images/products/${imageName}`}
                  alt="Exterior"
                  width={250}
                  height={150}
                  className="aspect-video w-full object-cover cursor-pointer "
                />

                <div className="border-t border-white/10 bg-black/80 py-2 text-center">
                  <p className="font-orbitron text-[11px] uppercase tracking-[0.25em] text-slate-400">
                    Exterior
                  </p>
                </div>
              </button>

              {/* Motor */}
              <button
                onClick={() => setPreview("motor")}
                className={`  overflow-hidden  rounded-2xl  border-2  transition-all
      ${
        preview === "motor"
          ? "border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.4)]"
          : "border-white/10 hover:border-cyan-400/40"
      }
    `}
              >
                <Image
                  src={`/images/motor/${motorImages[selectedEnergy]}`}
                  alt="Motor"
                  width={250}
                  height={150}
                  className="aspect-video w-full object-cover cursor-pointer"
                />

                <div className="border-t border-white/10 bg-black/80 py-2 text-center">
                  <p className="font-orbitron text-[11px] uppercase tracking-[0.25em] text-slate-400">
                    Motor
                  </p>
                </div>
              </button>

              {/* Interior */}
              <button
                onClick={() => setPreview("interior")}
                className={`  overflow-hidden  rounded-2xl  border-2  transition-all
      ${
        preview === "interior"
          ? "border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.4)]"
          : "border-white/10 hover:border-cyan-400/40"
      }
    `}
              >
                <Image
                  src={`/images/asientos/${interiorImages[selectedInterior]}`}
                  alt="Interior"
                  width={250}
                  height={150}
                  className="aspect-video w-full object-cover cursor-pointer"
                />

                <div className="border-t border-white/10 bg-black/80 py-2 text-center">
                  <p className="font-orbitron text-[11px] uppercase tracking-[0.25em] text-slate-400">
                    Interior
                  </p>
                </div>
              </button>

              <button
                onClick={() => setPreview("dashboard")}
                className={`  overflow-hidden  rounded-2xl  border-2  transition-all
      ${
        preview === "dashboard"
          ? "border-cyan-400 shadow-[0_0_20px_rgba(34,211,238,.4)]"
          : "border-white/10 hover:border-cyan-400/40"
      }
    `}
              >
                <Image
                  src={`/images/tablero/${dashboardImages[selectedDashboard]}`}
                  alt="Dashboard"
                  width={250}
                  height={150}
                  className="aspect-video w-full object-cover cursor-pointer"
                />

                <div className="border-t border-white/10 bg-black/80 py-2 text-center">
                  <p className="font-orbitron text-[11px] uppercase tracking-[0.25em] text-slate-400">
                    Dashboard
                  </p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Llantas */}
        <div className="lg:sticky lg:top-24">
          <div className="mt-4">
            <h3 className="mb-3 font-orbitron text-cyan-300 uppercase">
              Wheels
            </h3>

            <div className="flex flex-wrap gap-3">
              {product.customizableOptions?.wheels?.map((wheel) => (
                <button
                  key={wheel}
                  onClick={() => {
                    setSelectedWheel(wheel);
                    setPreview("exterior");
                  }}
                  className={`  rounded-xl  border  px-4  py-2  transition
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
                  onClick={() => {
                    setSelectedEnergy(energy);
                    setPreview("motor");
                  }}
                  className={`  rounded-xl  border  px-4  py-2  transition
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
          <div className="mt-4">
            <h3 className="mb-3 font-orbitron text-cyan-300 uppercase">
              Interior
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {Object.keys(interiorPrice).map((interior) => (
                <button
                  key={interior}
                  onClick={() => {
                    setSelectedInterior(interior);
                    setPreview("interior");
                  }}
                  className={`  rounded-xl  border  px-4  py-3  transition
          ${
            selectedInterior === interior
              ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
              : "border-white/10 bg-white/5 text-white"
          }
        `}
                >
                  {interior}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-4">
            <h3 className="mb-3 font-orbitron text-cyan-300 uppercase">
              Tablero
            </h3>

            <div className="grid grid-cols-1 gap-3">
              {Object.keys(dashboardPrice).map((dashboard) => (
                <button
                  key={dashboard}
                  onClick={() => {
                    setSelectedDashboard(dashboard);
                    setPreview("dashboard");
                  }}
                  className={`  rounded-xl  border  px-4  py-3  transition
          ${
            selectedDashboard === dashboard
              ? "border-cyan-400 bg-cyan-500/10 text-cyan-300"
              : "border-white/10 bg-white/5 text-white"
          }
        `}
                >
                  {dashboard}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
              Final Price
            </p>

            <p className="mt-2 text-4xl font-black text-cyan-400">
              ${finalPrice.toLocaleString()}
            </p>

            <p className="mt-2 text-sm text-slate-500">
              Base Price ${product.price.toLocaleString()}
            </p>

            <p className="mt-1 text-sm font-medium text-cyan-400">
              Stock Available: {product.stock}
            </p>

            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={`  mt-6  w-full  rounded-2xl  border  py-4  font-semibold  uppercase  tracking-[0.2em]  transition
    ${
      product.stock === 0
        ? "cursor-not-allowed border-red-500/40 bg-red-500/10 text-red-300"
        : "border-cyan-400/40 bg-cyan-500/10 text-cyan-300 hover:bg-cyan-500/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.4)]"
    }
  `}
            >
              {product.stock === 0 ? "Out of Stock" : "Add Vehicle"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
