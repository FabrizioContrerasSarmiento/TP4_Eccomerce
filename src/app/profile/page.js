"use client";

import { useUser } from "@/context/UserContext";
import { useEffect, useState } from "react";
import OrderCard from "@/components/OrderCard";

export default function ProfilePage() {
  const { activeUser } = useUser();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  if (!activeUser) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-black text-white">
        Please login.
      </main>
    );
  }

  useEffect(() => {
    if (!activeUser) return;

    const fetchOrders = async () => {
      try {
        const response = await fetch(`/api/orders/user/${activeUser.id}`);
        const data = await response.json();

        setOrders(data.orders);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [activeUser]);

  return (
    <main className="min-h-screen bg-black px-6 py-12 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-10 text-center text-5xl font-bold tracking-widest text-cyan-300">
          USER PROFILE
        </h1>

        <div className="mb-10 rounded-3xl border border-cyan-500/20 bg-white/5 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-2xl font-semibold text-cyan-300">
            User Information
          </h2>

          <div className="space-y-3">
            <p>
              <span className="font-semibold text-cyan-300">Name:</span>{" "}
              {activeUser.name}
            </p>

            <p>
              <span className="font-semibold text-cyan-300">Email:</span>{" "}
              {activeUser.email}
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-8 backdrop-blur-md">
          <h2 className="mb-6 text-2xl font-semibold text-cyan-300">
            Purchase History
          </h2>

          {loading ? (
            <p className="text-slate-400">Loading...</p>
          ) : orders.length === 0 ? (
            <p className="text-slate-400">No orders yet.</p>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <OrderCard key={order._id} order={order} />
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
