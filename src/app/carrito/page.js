"use client";

import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function CarritoPage() {
  const { cart, increaseQuantity, decreaseQuantity, removeItem } = useCart();
  const [showModal, setShowModal] = useState(false);

  const handleCheckout = () => {
    setShowModal(true);
  };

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
          <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-12 text-center backdrop-blur-xl">
            <h2 className="mb-4 text-3xl font-bold text-cyan-300">
              No hay vehículos seleccionados
            </h2>

            <p className="text-slate-400">
              Configure un vehículo para comenzar su experiencia Quantum.
            </p>
          </div>
        ) : (
          <div className="space-y-10">
            {cart.map((item, index) => (
              <div
                key={index}
                className="
  relative
  overflow-hidden
  rounded-[40px]
  border
  border-cyan-500/20
  bg-gradient-to-br
  from-slate-950
  via-black
  to-slate-950
  p-10
  hover:border-cyan-400/30
  transition-all
  duration-500
"
              >
                <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

                <div className="relative z-10 grid gap-10 lg:grid-cols-2">
                  <div>
                    <Image
                      src={`/images/products/${item.image}`}
                      alt={item.name}
                      width={800}
                      height={500}
                      className="w-full rounded-2xl"
                    />
                  </div>

                  <div className="relative flex flex-col justify-center">
                    <div
                      className="
      absolute
      -right-4
      -top-16
      font-orbitron
      text-[10rem]
      font-black
      leading-none
      text-white/[0.03]
      pointer-events-none
    "
                    >
                      {String(index + 1).padStart(2, "0")}
                    </div>

                    <p className="font-orbitron text-xs uppercase tracking-[0.6em] text-cyan-400">
                      Quantum Series
                    </p>

                    <h2
                      className="
      mt-4
      font-orbitron
      text-6xl
      font-black
      uppercase
      leading-none
      text-white
    "
                    >
                      {item.name}
                    </h2>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <span className="rounded-full border border-cyan-500/30 px-4 py-2 text-cyan-300">
                        {item.color}
                      </span>

                      <span className="rounded-full border border-cyan-500/30 px-4 py-2 text-cyan-300">
                        {item.wheel}
                      </span>

                      <span className="rounded-full border border-cyan-500/30 px-4 py-2 text-cyan-300">
                        {item.energy}
                      </span>
                    </div>

                    <div className="mt-10 border-t border-white/10 pt-8">
                      <p className="font-orbitron text-xs uppercase tracking-[0.5em] text-slate-500">
                        Vehicle Price
                      </p>

                      <p
                        className="
        mt-3
        font-orbitron
        text-7xl
        font-black
        leading-none
        text-cyan-400
      "
                      >
                        ${(item.price * item.quantity).toLocaleString()}
                      </p>

                      <p className="mt-3 text-slate-500">
                        ${item.price.toLocaleString()} × {item.quantity}
                      </p>
                    </div>

                    <div className="mt-8 flex items-center gap-4">
                      <button
                        onClick={() => decreaseQuantity(index)}
                        className="
        h-14
        w-14
        rounded-full
        border
        border-cyan-500/20
        bg-cyan-500/5
        text-2xl
        transition
        hover:border-cyan-400
        hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]
      "
                      >
                        −
                      </button>

                      <span className="font-orbitron text-3xl text-white">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(index)}
                        className="
        h-14
        w-14
        rounded-full
        border
        border-cyan-500/20
        bg-cyan-500/5
        text-2xl
        transition
        hover:border-cyan-400
        hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]
      "
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeItem(index)}
                      className="
      mt-8
      w-fit
      rounded-2xl
      border
      border-red-500/30
      bg-red-500/5
      px-6
      py-3
      text-red-400
      transition
      hover:bg-red-500/10
    "
                    >
                      Remove Vehicle
                    </button>
                  </div>
                </div>
              </div>
            ))}

            <div
              className="
    rounded-[40px]
    border
    border-cyan-500/20
    bg-gradient-to-br
    from-slate-950
    via-black
    to-slate-950
    p-10
  "
            >
              <p className="font-orbitron text-xs uppercase tracking-[0.6em] text-cyan-400">
                Order Summary
              </p>

              <h2
                className="
      mt-4
      font-orbitron
      text-7xl
      font-black
      text-white
      leading-none
    "
              >
                ${total.toLocaleString()}
              </h2>

              <p className="mt-4 text-slate-500">
                Quantum Motors · Premium Configuration
              </p>

              <button
                onClick={handleCheckout}
                className="
      mt-8
      w-full
      rounded-2xl
      border
      border-cyan-400/40
      bg-cyan-500/10
      py-5
      font-orbitron
      text-lg
      uppercase
      tracking-[0.3em]
      text-cyan-300
      transition
      hover:bg-cyan-500/20
      hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]
    "
              >
                Complete Purchase
              </button>
            </div>
          </div>
        )}
      </div>
      {showModal && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="rounded-3xl border border-cyan-400/30 bg-slate-950 p-10 text-center shadow-[0_0_60px_rgba(34,211,238,0.3)]">
            <h2
              className="
    font-orbitron
    text-4xl
    font-black
    uppercase
    tracking-[0.2em]
    text-cyan-300
  "
            >
              PURCHASE CONFIRMED
            </h2>

            <p className="mt-6 text-slate-400">
              Your Quantum vehicle configuration has been successfully
              registered.
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="
          mt-8
          rounded-xl
          border
          border-cyan-400/40
          px-6
          py-3
          text-cyan-300
          hover:bg-cyan-500/10
        "
            >
              Cerrar
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
