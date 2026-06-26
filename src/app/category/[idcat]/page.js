import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";

import ProductGrid from "@/components/ProductGrid";
import { getCategoryById } from "@/lib/categories";
import { getProductsByCategory } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function CategoryProductsPage({ params }) {
  const { idcat } = await params;
  const category = await getCategoryById(idcat);

  const theme = {
    "Hover Sedan": {
      color: "cyan",
      text: "text-cyan-400",
      border: "border-cyan-500/30",
      bg: "bg-cyan-500/10",
    },

    "Cyber SUV": {
      color: "violet",
      text: "text-violet-400",
      border: "border-violet-500/30",
      bg: "bg-violet-500/10",
    },

    HyperSport: {
      color: "red",
      text: "text-red-400",
      border: "border-red-500/30",
      bg: "bg-red-500/10",
    },
  };

  const currentTheme = theme[category.name];

  if (!category) {
    notFound();
  }

  const products = await getProductsByCategory(category._id);

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <Link
          href="/categories"
          className={`
          font-orbitron
          uppercase
          tracking-[0.3em]
          text-sm
          ${currentTheme.text}
        `}
        >
          ← Back
        </Link>

        <section className="mt-12 mb-24">
          <p
            className={`
            font-orbitron
            uppercase
            tracking-[0.5em]
            text-sm
            ${currentTheme.text}
          `}
          >
            Category
          </p>

          <h1
            className="
            mt-6
            font-orbitron
            text-7xl
            font-black
            uppercase
          "
          >
            {category.name}
          </h1>

          <div
            className={`
            mt-8
            h-px
            w-40
            ${currentTheme.bg}
          `}
          />

          <p className="mt-8 max-w-3xl text-lg text-slate-400">
            {category.description}
          </p>
        </section>

        <div className="space-y-32">
          {products.map((product, index) => (
            <Link
              key={product._id}
              href={`/product/${product._id}`}
              className="group block"
            >
              <div
                className={`
                grid
                items-center
                gap-12
                lg:grid-cols-12
                ${index % 2 !== 0 ? "lg:grid-flow-col-dense" : ""}
              `}
              >
                <div
                  className={`
                  lg:col-span-7
                  ${index % 2 !== 0 ? "lg:col-start-6" : ""}
                `}
                >
                  <div
                    className={`
                    overflow-hidden
                    rounded-[32px]
                    border
                    ${currentTheme.border}
                  `}
                  >
                    <Image
                      src={`/images/products/${product.image}`}
                      alt={product.name}
                      width={1200}
                      height={700}
                      className="
    w-full
    h-auto
    transition-all
    duration-700
    group-hover:scale-105
  "
                    />
                  </div>
                </div>

                <div
                  className={`
                  lg:col-span-5
                  ${index % 2 !== 0 ? "lg:col-start-1" : ""}
                `}
                >
                  <div
                    className="
                    font-orbitron
                    text-[8rem]
                    font-black
                    text-white/[0.03]
                    leading-none
                  "
                  >
                    0{index + 1}
                  </div>

                  <h2
                    className="
                    -mt-10
                    font-orbitron
                    text-5xl
                    font-black
                    uppercase
                  "
                  >
                    {product.name}
                  </h2>

                  <p className="mt-6 text-slate-400 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="mt-10 flex items-center gap-8">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                        Stock
                      </p>

                      <p className="mt-2 text-white">{product.stock}</p>
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                        Price
                      </p>

                      <p
                        className={`
                        mt-2
                        text-4xl
                        font-bold
                        ${currentTheme.text}
                      `}
                      >
                        ${product.price.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`
                    mt-10
                    inline-flex
                    border-b
                    pb-2
                    uppercase
                    tracking-[0.3em]
                    ${currentTheme.text}
                  `}
                  >
                    Configure →
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
