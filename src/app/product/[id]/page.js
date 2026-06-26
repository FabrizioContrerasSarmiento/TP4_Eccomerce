import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import ProductCustomizer from "@/components/ProductCustom";

export default async function ProductPage({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black text-white py-10">
      <ProductCustomizer product={product} />
    </main>
  );
}
