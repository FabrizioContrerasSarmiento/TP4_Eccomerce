"use client";
import SalesChart from "./SalesChart";

export default function Overview({ orders, users }) {
  const latestOrders = [...orders].slice(0, 5);

  const totalUsers = users.length;

  const pendingOrders = orders.filter(
    (order) => order.status === "Pending",
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "Shipped",
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered",
  ).length;

  const cancelledOrders = orders.filter(
    (order) => order.status === "Cancelled",
  ).length;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyRevenue = orders
    .filter((order) => {
      const date = new Date(order.createdAt);

      return (
        date.getMonth() === currentMonth && date.getFullYear() === currentYear
      );
    })
    .reduce((acc, order) => acc + order.total, 0);

  const latestUsers = [...users].slice(0, 5);

  return (
    <section className="space-y-8">
      <div className="grid gap-4 md:grid-cols-5">
        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Users</p>
          <h2 className="mt-1 text-2xl font-bold">{totalUsers}</h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Monthly Revenue</p>
          <h2 className="mt-1 text-2xl font-bold">
            ${monthlyRevenue.toLocaleString("es-AR")}
          </h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Pending</p>
          <h2 className="mt-1 text-2xl font-bold">{pendingOrders}</h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Shipped</p>
          <h2 className="mt-1 text-2xl font-bold">{shippedOrders}</h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Delivered</p>
          <h2 className="mt-1 text-2xl font-bold">{deliveredOrders}</h2>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">Cancelled</p>
          <h2 className="mt-1 text-2xl font-bold">{cancelledOrders}</h2>
        </div>
      </div>

      <SalesChart orders={orders} />
    </section>
  );
}
