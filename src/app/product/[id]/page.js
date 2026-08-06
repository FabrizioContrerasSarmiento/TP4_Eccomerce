import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import ProductCustomizer from "@/components/ProductCustom";

export async function generateMetadata({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) {
    return {
      title: "Vehicle Not Found | Quantum Motors",
      description: "The requested vehicle could not be found.",
    };
  }

  return {
    title: `${product.name} | Quantum Motors`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Quantum Motors`,
      description: product.description,
      images: [`/images/products/${product.image}`],
    },
  };
}

export default async function ProductPage({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-black py-10 text-white">
      <ProductCustomizer product={product} />
    </main>
  );
}
