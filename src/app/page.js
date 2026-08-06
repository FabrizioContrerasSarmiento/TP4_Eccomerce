import ProductGrid from "@/components/ProductGrid";
import { getProducts } from "@/lib/products";
import HeroSection from "@/components/customHome/HeroSection";
import FeaturedVehicles from "@/components/customHome/FeatureVehicles";
import Link from "next/link";
import Image from "next/image";
import AboutSection from "@/components/aboutSection";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Quantum Motors | Futuristic Vehicles",
  description: "Explore the next generation of futuristic vehicles.",
};

export default async function Home() {
  const products = await getProducts();

  const featuredProducts = products.slice(0, 3);

  return (
    <main className="min-h-screen bg-black  text-slate-900">
      <HeroSection />

      <section className="mx-auto max-w-7xl px-6 py-18 text-center">
        <p className="text-sm uppercase tracking-[0.5em] text-cyan-400">
          Quantum Motors
        </p>

        <h2 className="mt-4 text-5xl text-white font-extrabold uppercase tracking-[0.2em]">
          Featured Vehicles
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-slate-400">
          Discover the next generation of mobility powered by Electric, Solar,
          Hydrogen, and Fusion technologies.
        </p>
      </section>

      <FeaturedVehicles products={products} />

      <section className="mx-auto max-w-7xl px-10 pb-10 py-10">
        <div className="mb-15 text-center">
          <p className="font-orbitron text-cyan-400 tracking-[0.5em] uppercase text-sm">
            Power Systems
          </p>

          <h2 className="mt-6 font-orbitron text-6xl font-black uppercase text-white">
            Future Energy
          </h2>
        </div>

        <div className="space-y-10">
          <div className="grid lg:grid-cols-12 gap-6 items-center py-4 mx-auto w-[80%]">
            <div className="lg:col-span-3">
              <span className="font-orbitron text-[5rem] text-white/5">01</span>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-orbitron text-3xl text-cyan-300">ELECTRIC</h3>

              <p className="mt-4 max-w-2xl text-slate-400 text-lg">
                Optimized propulsion system for smart cities, delivering instant
                acceleration and maximum energy efficiency.
              </p>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          <div className="grid lg:grid-cols-12 gap-6 items-center py-4 mx-auto w-[80%]">
            <div className="lg:col-span-3">
              <span className="font-orbitron text-[5rem] text-white/5">02</span>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-orbitron text-3xl text-cyan-300">SOLAR</h3>

              <p className="mt-4 max-w-2xl text-slate-400 text-lg">
                Integrated smart solar panels capable of harvesting energy
                during every journey, extending the vehicle's driving range.
              </p>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          <div className="grid lg:grid-cols-12 gap-6 items-center py-4 mx-auto w-[80%]">
            <div className="lg:col-span-3">
              <span className="font-orbitron text-[5rem] text-white/5">03</span>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-orbitron text-3xl text-cyan-300">HYDROGEN</h3>

              <p className="mt-4 max-w-2xl text-slate-400 text-lg">
                Next-generation hydrogen technology engineered to deliver
                long-range performance without compromising power.
              </p>
            </div>
          </div>

          <div className="h-px bg-white/5" />

          <div className="grid lg:grid-cols-12 gap-6 items-center py-4 mx-auto w-[80%]">
            <div className="lg:col-span-3">
              <span className="font-orbitron text-[5rem] text-white/5">04</span>
            </div>

            <div className="lg:col-span-9">
              <h3 className="font-orbitron text-3xl text-cyan-300">FUSION</h3>

              <p className="mt-4 max-w-2xl text-slate-400 text-lg">
                The ultimate technological achievement of Quantum Motors.
                Extreme power, advanced range, and limitless performance.
              </p>
            </div>
          </div>
        </div>
      </section>
      <AboutSection />
    </main>
  );
}
