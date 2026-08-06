"use client";

import { useState } from "react";

import CategoryManager from "./CategoryManager";
import ProductManager from "./ProductManager";
import OrderManager from "./OrderManager";
import Overview from "./Overview";
import UserManager from "./UserManager";

export default function DashboardTabs({ categories, products, orders, users }) {
  const [tab, setTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "categories", label: "Categories" },
    { id: "products", label: "Products" },
    { id: "orders", label: "Orders" },
    { id: "users", label: "Users" },
  ];
  return (
    <div>
      <div className="mb-8 flex gap-3">
        {tabs.map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id)}
            className={`rounded-lg px-5 py-3 text-sm font-semibold transition ${
              tab === item.id
                ? "bg-slate-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "overview" && <Overview orders={orders} users={users} />}

      {tab === "categories" && (
        <CategoryManager initialCategories={categories} />
      )}

      {tab === "products" && (
        <ProductManager
          initialCategories={categories}
          initialProducts={products}
        />
      )}

      {tab === "orders" && <OrderManager initialOrders={orders} />}
      {tab === "users" && <UserManager initialUsers={users} />}
    </div>
  );
}
