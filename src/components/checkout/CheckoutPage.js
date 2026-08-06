"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useUser } from "@/context/UserContext";
import { useRouter } from "next/navigation";

export default function CheckoutPage() {
  const { cart, clearCart } = useCart();
  const { activeUser } = useUser();
  const router = useRouter();

  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: activeUser?.email || "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
    notes: "",
  });

  const [errors, setErrors] = useState({});

  const [showSuccess, setShowSuccess] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function validateForm() {
    const newErrors = {};

    if (!form.firstName.trim()) {
      newErrors.firstName = "First name is required.";
    }

    if (!form.lastName.trim()) {
      newErrors.lastName = "Last name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    }

    if (!form.phone.trim()) {
      newErrors.phone = "Phone is required.";
    }

    if (!form.address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (!form.postalCode.trim()) {
      newErrors.postalCode = "Postal code is required.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  const handleCheckout = async () => {
    if (!validateForm()) return;
    if (cart.length === 0) return;

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: activeUser.id,

          customer: {
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            phone: form.phone,
          },

          shipping: {
            address: form.address,
            city: form.city,
            postalCode: form.postalCode,
            notes: form.notes,
          },

          products: cart,
          total,
        }),
      });

      if (!response.ok) {
        throw new Error("No se pudo crear la orden.");
      }

      clearCart();

      setShowSuccess(true);

      setTimeout(() => {
        router.push("/profile"); // después vemos si esta es la ruta correcta
      }, 2500);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <h1 className="mb-10 text-center text-5xl font-black uppercase">
          Checkout
        </h1>

        <div className="grid gap-12 lg:grid-cols-2">
          {/* FORM */}

          <div className="rounded-3xl border border-cyan-500/20 p-8">
            <h2 className="mb-6 text-2xl font-bold">Contact Information</h2>

            <div className="space-y-4">
              <input
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.firstName ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.firstName && (
                <p className="mt-1 text-sm text-red-400">{errors.firstName}</p>
              )}

              <input
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.lastName ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.lastName && (
                <p className="mt-1 text-sm text-red-400">{errors.lastName}</p>
              )}

              <input
                name="email"
                placeholder="Email"
                value={form.email}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.email ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-400">{errors.email}</p>
              )}

              <input
                name="phone"
                placeholder="Phone"
                value={form.phone}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.phone ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.phone && (
                <p className="mt-1 text-sm text-red-400">{errors.phone}</p>
              )}
            </div>

            <h2 className="mt-10 mb-6 text-2xl font-bold">Shipping</h2>

            <div className="space-y-4">
              <input
                name="address"
                placeholder="Address"
                value={form.address}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.address ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.address && (
                <p className="mt-1 text-sm text-red-400">{errors.address}</p>
              )}

              <input
                name="city"
                placeholder="City"
                value={form.city}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.city ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.city && (
                <p className="mt-1 text-sm text-red-400">{errors.city}</p>
              )}

              <input
                name="postalCode"
                placeholder="Postal Code"
                value={form.postalCode}
                onChange={handleChange}
                className={`w-full rounded-xl bg-slate-900 p-4 border ${
                  errors.postalCode ? "border-red-500" : "border-slate-700"
                }`}
              />

              {errors.postalCode && (
                <p className="mt-1 text-sm text-red-400">{errors.postalCode}</p>
              )}

              <textarea
                name="notes"
                placeholder="Notes"
                value={form.notes}
                onChange={handleChange}
                className="h-32 w-full rounded-xl bg-slate-900 p-4"
              />
            </div>
          </div>

          {/* RESUMEN */}

          <div className="rounded-3xl border border-cyan-500/20 p-8">
            <h2 className="mb-6 text-2xl font-bold">Order Summary</h2>

            {cart.map((item, index) => (
              <div
                key={index}
                className="mb-4 flex justify-between border-b border-white/10 pb-4"
              >
                <div>
                  <p>{item.name}</p>
                  <p className="text-sm text-slate-400">x{item.quantity}</p>
                </div>

                <p>${(item.price * item.quantity).toLocaleString("es-AR")}</p>
              </div>
            ))}

            <h2 className="mt-8 text-2xl sm:text-3xl lg:text-4xl font-black text-cyan-400 break-words">
              ${total.toLocaleString("es-AR")}
            </h2>

            <button
              onClick={handleCheckout}
              className="mt-10 w-full rounded-2xl bg-cyan-500 py-3 sm:py-4 text-sm sm:text-base font-bold text-black transition hover:bg-cyan-400 cursor-pointer"
            >
              Complete Purchase
            </button>
          </div>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border border-cyan-500/30 bg-slate-950 p-10 text-center shadow-[0_0_40px_rgba(34,211,238,0.25)]">
            <div className="mb-6 text-6xl text-cyan-400">✓</div>

            <h2 className="font-orbitron text-3xl font-black uppercase text-white">
              Purchase Completed
            </h2>

            <p className="mt-4 text-slate-400">
              Your Quantum vehicle has been successfully ordered.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
