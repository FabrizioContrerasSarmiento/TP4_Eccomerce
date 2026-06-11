import { notFound } from "next/navigation";
import { getProductById } from "@/lib/products";
import Image from "next/image";

export default async function ProductPage({ params }) {
  const { id } = await params;

  const product = await getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 p-10">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold">{product.name}</h1>
        <Image
          src={`/images/products/${product.image}`}
          alt={product.name}
          width={800}
          height={500}
        />

        <p className="mt-4 text-slate-600">{product.description}</p>

        <p className="mt-6 text-2xl font-semibold text-emerald-700">
          ${product.price}
        </p>

        <p className="mt-2 text-slate-500">Stock: {product.stock}</p>

        <div className="mt-8">
          <h2 className="text-xl font-semibold">Colores</h2>

          <div className="mt-2 flex gap-2">
            {product.customizableOptions?.colors?.map((color) => (
              <span key={color} className="rounded-lg border px-3 py-2">
                {color}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold">Llantas</h2>

          <div className="mt-2 flex gap-2">
            {product.customizableOptions?.wheels?.map((wheel) => (
              <span key={wheel} className="rounded-lg border px-3 py-2">
                {wheel}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <h2 className="text-xl font-semibold">Tipo de energía</h2>

          <div className="mt-2 flex gap-2">
            {product.customizableOptions?.energyType?.map((energy) => (
              <span key={energy} className="rounded-lg border px-3 py-2">
                {energy}
              </span>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
