"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";

export default function CarritoPage() {
  const { cart, increaseQuantity, decreaseQuantity, removeItem, clearCart } =
    useCart();
  const router = useRouter();
  const { activeUser } = useUser();

  const handleCheckout = () => {
    if (!activeUser) {
      router.push("/login");
      return;
    }

    router.push("/checkout");
  };

  const vehicleCount = cart.reduce((total, item) => total + item.quantity, 0);

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 text-center">
          <p className="mb-2 text-sm uppercase tracking-[0.5em] text-cyan-400">
            Quantum Motors
          </p>

          <h1 className="text-5xl font-extrabold uppercase tracking-[0.3em]">
            Quantum Garage
          </h1>

          <div className="mx-auto mt-6 h-px w-48 bg-cyan-500/50" />
        </div>

        {cart.length === 0 ? (
          <div className="mt-20 rounded-[32px] border border-cyan-500/20 bg-slate-950 p-16 text-center">
            <h2 className="font-orbitron text-4xl font-black uppercase text-white">
              Cart Empty
            </h2>

            <p className="mt-6 text-lg text-slate-400">
              Your Quantum garage is currently empty. Configure your first
              vehicle to begin your journey.
            </p>

            <Link
              href="/categories"
              className="mt-10 inline-flex rounded-2xl border border-cyan-400/40 bg-cyan-500/10 px-8 py-4 font-orbitron uppercase tracking-[0.2em] text-cyan-300 transition hover:bg-cyan-500/20 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              Explore Vehicles
            </Link>
          </div>
        ) : (
          <div className="space-y-10">
            {cart.map((item, index) => (
              <div
                key={index}
                className="relative overflow-hidden rounded-[40px] border border-cyan-500/20 bg-gradient-to-br from-slate-950 via-black to-slate-950 p-8"
              >
                <div className="absolute inset-0 bg-cyan-500/5 blur-[120px]" />

                <div className="relative z-10">
                  {/* HEADER */}
                  <div className="flex flex-col gap-6 border-b border-white/10 pb-6 md:flex-row md:items-start md:justify-between">
                    <div>
                      <p className="font-orbitron text-xs uppercase tracking-[0.3em] sm:tracking-[0.5em] text-cyan-400">
                        Quantum Series
                      </p>

                      <h2 className="mt-3 font-orbitron text-2xl sm:text-3xl lg:text-4xl font-black uppercase">
                        {item.name}
                      </h2>
                    </div>

                    <div className="text-left md:text-right">
                      <p className="text-xs uppercase tracking-[0.2em] sm:tracking-[0.4em] text-slate-500">
                        Configuration Price
                      </p>

                      <h2 className="mt-2 font-orbitron text-3xl sm:text-4xl lg:text-5xl font-black text-cyan-400 break-words">
                        ${(item.price * item.quantity).toLocaleString()}
                      </h2>
                    </div>
                  </div>

                  {/* BODY */}

                  <div className="mt-8 grid lg:grid-cols-[1.7fr_1fr] gap-10">
                    {/* IZQUIERDA */}

                    <div>
                      <Image
                        src={`/images/products/${item.image}`}
                        alt={item.name}
                        width={1000}
                        height={500}
                        className="w-full rounded-[28px]"
                      />

                      <div className="mt-5 grid grid-cols-3 gap-4">
                        <Image
                          src={`/images/motor/${
                            item.energy === "Electric"
                              ? "motorElectrico.png"
                              : item.energy === "Solar"
                                ? "motorSolar.png"
                                : item.energy === "Hydrogen"
                                  ? "motorHidrogeno.png"
                                  : "motorFusion.png"
                          }`}
                          alt=""
                          width={300}
                          height={150}
                          className="rounded-2xl border border-cyan-500/20"
                        />

                        <Image
                          src={`/images/asientos/${
                            item.interior === "Standard"
                              ? "interiorStandard.png"
                              : item.interior === "Premium"
                                ? "interiorPremium.png"
                                : "interiorCarbon.png"
                          }`}
                          alt=""
                          width={300}
                          height={180}
                          className="rounded-2xl border border-cyan-500/20"
                        />

                        <Image
                          src={`/images/tablero/${
                            item.dashboard === "Tablero Clasico"
                              ? "tableroClasico.png"
                              : item.dashboard === "Tablero Digital"
                                ? "tableroDigital.png"
                                : "tableroAi.png"
                          }`}
                          alt=""
                          width={300}
                          height={180}
                          className="rounded-2xl border border-cyan-500/20"
                        />
                      </div>
                    </div>

                    {/* DERECHA */}

                    <div className="flex flex-col h-full">
                      <div className="space-y-5">
                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="uppercase tracking-[0.3em] text-slate-500">
                            Wheels
                          </span>

                          <span>{item.wheel}</span>
                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="uppercase tracking-[0.3em] text-slate-500">
                            Energy
                          </span>

                          <span>{item.energy}</span>
                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="uppercase tracking-[0.3em] text-slate-500">
                            Interior
                          </span>

                          <span>{item.interior}</span>
                        </div>

                        <div className="flex justify-between border-b border-white/10 pb-3">
                          <span className="uppercase tracking-[0.3em] text-slate-500">
                            Dashboard
                          </span>

                          <span>{item.dashboard}</span>
                        </div>
                      </div>

                      <div className="mt-auto pt-10">
                        <div className="flex items-end justify-between">
                          {/* Cantidad */}
                          <div className="flex items-center gap-4">
                            <button
                              onClick={() => decreaseQuantity(index)}
                              className="h-12 w-12 rounded-full border border-cyan-500/20 transition hover:border-cyan-400"
                            >
                              −
                            </button>

                            <span className="font-orbitron text-2xl">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() => increaseQuantity(index)}
                              className="h-12 w-12 rounded-full border border-cyan-500/20 transition hover:border-cyan-400"
                            >
                              +
                            </button>
                          </div>

                          {/* Acciones */}
                          <div className="flex flex-col gap-3">
                            <Link
                              href={`/product/${item.productId}`}
                              className="rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-6 py-3 text-center font-orbitron text-sm uppercase tracking-[0.2em] text-cyan-300 transition hover:bg-cyan-500/20 hover:shadow-[0_0_20px_rgba(34,211,238,0.35)]"
                            >
                              Configure
                            </Link>

                            <button
                              onClick={() => removeItem(index)}
                              className="rounded-xl border border-red-500/30 px-6 py-3 text-center text-red-400 transition hover:bg-red-500/10"
                            >
                              Remove Vehicle
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="rounded-[40px] border border-cyan-500/20 bg-gradient-to-br from-slate-950 via-black to-slate-950 p-10">
              <p className="font-orbitron text-xs uppercase tracking-[0.6em] text-cyan-400">
                Order Summary
              </p>

              <div className="mt-10 space-y-5">
                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="uppercase tracking-[0.25em] text-slate-500">
                    Vehicles
                  </span>

                  <span className="font-orbitron text-white">
                    {vehicleCount}
                  </span>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="uppercase tracking-[0.25em] text-slate-500">
                    Estimated Delivery
                  </span>

                  <span className="text-white">7-10 Days</span>
                </div>

                <div className="flex justify-between border-b border-white/10 pb-4">
                  <span className="uppercase tracking-[0.25em] text-slate-500">
                    Configuration
                  </span>

                  <span className="text-cyan-300">Premium</span>
                </div>
              </div>

              <div className="mt-7  pt-4">
                <p className="font-orbitron text-xs uppercase tracking-[0.6em] text-slate-500">
                  Total
                </p>

                <h2 className="mt-3 font-orbitron text-3xl sm:text-4xl lg:text-4xl font-black leading-none text-cyan-400 break-words">
                  ${total.toLocaleString()}
                </h2>
              </div>

              <button
                onClick={handleCheckout}
                className="mt-10 w-full rounded-2xl border border-cyan-400/40 bg-cyan-500/10 py-3 sm:py-4 lg:py-5 font-orbitron text-sm sm:text-base lg:text-lg uppercase tracking-[0.15em] sm:tracking-[0.2em] lg:tracking-[0.3em] text-cyan-300 transition hover:bg-cyan-500/20 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
              >
                Complete Purchase →
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
