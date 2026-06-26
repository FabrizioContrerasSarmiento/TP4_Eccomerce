import Link from "next/link";
import Image from "next/image";
import { getCategories } from "@/lib/categories";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await getCategories();

  function getCategoryImage(name) {
    switch (name) {
      case "Hover Sedan":
        return "/images/home/default-sedan.png";

      case "Cyber SUV":
        return "/images/home/default-suv.png";

      case "HyperSport":
        return "/images/home/default-hyper.png";

      default:
        return "/images/home/default-sedan.png";
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <section className="mb-24 text-center">
          <p className="font-orbitron text-cyan-400 tracking-[0.5em] uppercase text-sm">
            Quantum Collection
          </p>

          <h1 className="mt-6 font-orbitron text-7xl font-black uppercase">
            Vehicle Classes
          </h1>

          <p className="mx-auto mt-8 max-w-3xl text-lg text-slate-400">
            Explore the three mobility divisions developed by Quantum Motors.
          </p>
        </section>

        {categories.length === 0 ? (
          <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-12 text-center">
            <p className="text-slate-400">
              Todavía no hay categorías cargadas.
            </p>
          </div>
        ) : (
          <div className="space-y-32">
            {categories.map((category, index) => (
              <Link
                key={category._id}
                href={`/category/${category._id}`}
                className="
                group
                relative
                block
                overflow-hidden
              "
              >
                {/* Número gigante */}
                <div
                  className="
                  absolute
                  right-0
                  top-0
                  font-orbitron
                  text-[12rem]
                  font-black
                  text-white/[0.03]
                  pointer-events-none
                  select-none
                "
                >
                  {`0${index + 1}`}
                </div>

                <div
                  className={`
                  grid
                  items-center
                  gap-12
                  lg:grid-cols-12
                  ${index % 2 !== 0 ? "lg:grid-flow-col-dense" : ""}
                `}
                >
                  {/* Imagen */}
                  <div
                    className={`
                    lg:col-span-7
                    ${index % 2 !== 0 ? "lg:col-start-6" : ""}
                  `}
                  >
                    <div className="overflow-hidden rounded-[32px] border border-cyan-500/10">
                      <Image
                        src={getCategoryImage(category.name)}
                        alt={category.name}
                        width={1200}
                        height={700}
                        className="
                        w-full
                        transition-all
                        duration-700
                        group-hover:scale-105
                      "
                      />
                    </div>
                  </div>

                  {/* Texto */}
                  <div
                    className={`
                    lg:col-span-5
                    ${index % 2 !== 0 ? "lg:col-start-1" : ""}
                  `}
                  >
                    <p className="font-orbitron text-cyan-400 tracking-[0.5em] uppercase text-sm">
                      Category
                    </p>

                    <h2
                      className="
                      mt-6
                      font-orbitron
                      text-6xl
                      font-black
                      uppercase
                      leading-none
                    "
                    >
                      {category.name}
                    </h2>

                    <div className="mt-8 h-px w-32 bg-cyan-500" />

                    <p className="mt-8 max-w-xl text-lg leading-relaxed text-slate-400">
                      {category.description}
                    </p>

                    <div
                      className="
                      mt-10
                      inline-flex
                      items-center
                      border-b
                      border-cyan-400
                      pb-2
                      text-cyan-300
                      uppercase
                      tracking-[0.3em]
                      transition
                      group-hover:text-white
                    "
                    >
                      Explore →
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
