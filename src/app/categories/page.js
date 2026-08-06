import Link from "next/link";
import Image from "next/image";
import { getCategories } from "@/lib/categories";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Vehicle Categories | Quantum Motors",
  description: "Browse our collection of futuristic vehicles.",
};

export default async function CategoriesPage() {
  const categories = await getCategories();

  function getCategoryImage(name) {
    switch (name) {
      case "Hover Sedan":
        return "/images/home/default-sedan1.png";

      case "Cyber SUV":
        return "/images/home/default-suv1.png";

      case "HyperSport":
        return "/images/home/default-hyper1.png";

      default:
        return "/images/home/default-sedan1.png";
    }
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-1">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/10 px-5 py-2.5 font-orbitron text-sm uppercase tracking-[0.3em] text-cyan-300 backdrop-blur-md transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-500/20 hover:text-cyan-200 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
          >
            ← Back
          </Link>
        </div>
        <section className="mb-10">
          <p className="font-orbitron uppercase tracking-[0.5em] text-cyan-400 text-sm">
            Quantum Motors
          </p>

          <h1 className="mt-6 text-4xl sm:text-5xl lg:text-7xl font-black font-orbitron leading-none uppercase">
            Discover
            <br />
            Our Vehicles
          </h1>

          <p className="mt-8 max-w-2xl text-base sm:text-lg lg:text-xl text-slate-400 leading-7 lg:leading-8">
            Three distinct mobility platforms engineered for luxury, performance
            and fully autonomous driving.
          </p>
        </section>

        {categories.length === 0 ? (
          <div className="rounded-3xl border border-cyan-500/20 bg-white/5 p-12 text-center">
            <p className="text-slate-400">
              Todavía no hay categorías cargadas.
            </p>
          </div>
        ) : (
          <div className="space-y-20">
            {categories.map((category) => (
              <section
                key={category._id}
                className="border-b border-white/10 pb-10"
              >
                <div className="grid items-center gap-10 lg:gap-16 lg:grid-cols-2">
                  {/* Texto */}
                  <div>
                    <p className="text-sm uppercase tracking-[0.45em] text-cyan-400 font-orbitron">
                      Quantum Motors
                    </p>

                    <h2 className="mt-6 font-orbitron text-3xl sm:text-4xl lg:text-6xlfont-black leading-none uppercase">
                      {category.name}
                    </h2>

                    <p className="mt-8 max-w-lg text-base sm:text-lg leading-8 text-slate-400">
                      {category.description}
                    </p>

                    <div className="mt-10 h-px w-28 bg-white/20" />

                    <Link
                      href={`/category/${category._id}`}
                      className="mt-10 inline-flex rounded-md border border-cyan-400 px-8 py-4 uppercase tracking-[0.25em] text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
                    >
                      Explore
                    </Link>
                  </div>

                  {/* Imagen */}

                  <div className="flex justify-center">
                    <Image
                      src={getCategoryImage(category.name)}
                      alt={category.name}
                      width={1100}
                      height={700}
                      className="w-full max-w-xs sm:max-w-md lg:max-w-4xl h-auto object-contain transition duration-700 hover:scale-105 "
                    />
                  </div>
                </div>

                {/* Características */}

                <div className="mt-10 grid gap-12 md:grid-cols-4">
                  <div>
                    <h3 className="text-4xl font-light">320</h3>
                    <p className="mt-3 text-slate-500 uppercase tracking-widest">
                      km/h
                    </p>
                  </div>

                  <div>
                    <h3 className="text-4xl font-light">0–100 km/h</h3>
                    <p className="mt-3 text-slate-500 uppercase tracking-widest">
                      Acceleration
                    </p>
                  </div>

                  <div>
                    <h3 className="text-4xl font-light">AI</h3>
                    <p className="mt-3 text-slate-500 uppercase tracking-widest">
                      Autonomous
                    </p>
                  </div>

                  <div>
                    <h3 className="text-4xl font-light">360°</h3>
                    <p className="mt-3 text-slate-500 uppercase tracking-widest">
                      Vision
                    </p>
                  </div>
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
