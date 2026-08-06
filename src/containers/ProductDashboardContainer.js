import CategoryManager from "@/components/dashboard/CategoryManager";
import ProductManager from "@/components/dashboard/ProductManager";
import OrderManager from "@/components/dashboard/OrderManager";
import DashboardTabs from "@/components/dashboard/DashboardTabs";

import { getCategories } from "@/lib/categories";
import { getProducts } from "@/lib/products";
import { getOrders } from "@/lib/orders";
import { getUsers } from "@/lib/users";

export default async function ProductDashboardContainer() {
  const [categories, products, orders, users] = await Promise.all([
    getCategories(),
    getProducts(),
    getOrders(),
    getUsers(),
  ]);

  return (
    <DashboardTabs
      categories={categories}
      products={products}
      orders={orders}
      users={users}
    />
  );
}
