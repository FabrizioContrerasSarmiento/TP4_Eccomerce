"use client";

import { useState } from "react";
import Image from "next/image";

export default function OrderManager({ initialOrders = [] }) {
  const [openOrder, setOpenOrder] = useState(null);
  const [orders, setOrders] = useState(initialOrders);

  function toggleOrder(id) {
    setOpenOrder((current) => (current === id ? null : id));
  }

  async function updateStatus(orderId, status) {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error("No se pudo actualizar el estado.");
      }

      setOrders((current) =>
        current.map((order) =>
          order._id === orderId ? { ...order, status } : order,
        ),
      );
    } catch (error) {
      console.error(error);
      alert("Error al actualizar el estado.");
    }
  }

  async function deleteOrder(orderId) {
    try {
      const response = await fetch(`/api/orders/${orderId}/delete`, {
        method: "DELETE",
      });

      const data = await response.json();
      console.log("DELETE RESPONSE:", data);

      if (!response.ok) {
        throw new Error(data.message);
      }

      setOrders((current) => current.filter((order) => order._id !== orderId));

      if (openOrder === orderId) {
        setOpenOrder(null);
      }
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <section className="rounded-lg border border-black/10 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-slate-900">Órdenes</h2>
          <p className="mt-2 text-sm text-slate-600">
            Historial completo de compras realizadas.
          </p>
        </div>

        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold">
          {orders.length} órdenes
        </span>
      </div>

      {initialOrders.length === 0 ? (
        <p className="mt-6 text-slate-600">
          Todavía no hay órdenes registradas.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article
              key={order._id}
              className="rounded-lg border border-slate-200 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold text-cyan-600">
                    Order #{order.orderNumber ?? order._id.slice(-6)}
                  </p>
                  <h3 className="text-lg font-semibold">
                    {order.user?.name || "Usuario eliminado"}
                  </h3>

                  <p className="text-sm text-slate-600">{order.user?.email}</p>

                  <p className="mt-2 text-sm text-slate-500">
                    📅{" "}
                    {new Date(order.createdAt).toLocaleDateString("es-AR", {
                      timeZone: "America/Argentina/Buenos_Aires",
                    })}
                  </p>

                  <p className="text-sm text-slate-500">
                    🕒{" "}
                    {new Date(order.createdAt).toLocaleTimeString("es-AR", {
                      hour: "2-digit",
                      minute: "2-digit",
                      timeZone: "America/Argentina/Buenos_Aires",
                    })}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-lg font-bold">${order.total}</p>

                  <p className="text-sm text-slate-500">
                    {order.products.length} producto(s)
                  </p>

                  <select
                    className="mt-3 rounded-lg border border-slate-300 px-3 py-2 text-sm"
                    value={order.status || "Pending"}
                    onChange={(e) => updateStatus(order._id, e.target.value)}
                  >
                    <option value="Pending">🟡 Pending</option>

                    <option value="Shipped">🚚 Shipped</option>
                    <option value="Delivered">✅ Delivered</option>
                    <option value="Cancelled">❌ Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="mt-4 flex gap-3">
                <button
                  onClick={() => toggleOrder(order._id)}
                  className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  {openOrder === order._id ? "Ocultar detalle" : "Ver detalle"}
                </button>

                <button
                  onClick={() => {
                    console.log(order);
                    console.log(order._id);
                    deleteOrder(order._id);
                  }}
                  className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Delete
                </button>
              </div>

              {openOrder === order._id && (
                <div className="mt-6 space-y-4">
                  {order.products.map((product, index) => (
                    <div
                      key={index}
                      className="flex gap-4 rounded-lg border border-slate-200 p-4"
                    >
                      <Image
                        src={`/images/products/${product.image}`}
                        alt={product.name}
                        width={160}
                        height={112}
                        className="h-28 w-40 rounded-lg object-cover"
                      />

                      <div className="flex-1">
                        <h4 className="text-lg font-semibold">
                          {product.name}
                        </h4>

                        <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-slate-600">
                          <p>
                            <strong>Energy:</strong> {product.energy}
                          </p>

                          <p>
                            <strong>Wheel:</strong> {product.wheel}
                          </p>

                          <p>
                            <strong>Interior:</strong> {product.interior}
                          </p>

                          <p>
                            <strong>Dashboard:</strong> {product.dashboard}
                          </p>

                          <p>
                            <strong>Cantidad:</strong> {product.quantity}
                          </p>

                          <p>
                            <strong>Precio:</strong> ${product.price}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
