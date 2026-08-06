import Image from "next/image";

export default function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-black py-40">
      {/* Glow de fondo */}
      <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[180px]" />

      <div className="relative mx-auto grid max-w-[1700px] items-center gap-20 px-8 lg:grid-cols-2 xl:px-14">
        {/* Texto */}
        <div>
          <p className="font-orbitron text-sm uppercase tracking-[0.5em] text-cyan-400 glow-cyan">
            About Quantum
          </p>

          <h2 className="mt-6 font-orbitron text-5xl font-black uppercase leading-none text-white md:text-6xl">
            Engineering
            <br />
            Tomorrow
          </h2>

          <div className="glow-box mt-8 mb-10 h-[2px] w-32 rounded-full" />

          <p className="max-w-xl text-lg leading-relaxed text-slate-400">
            Quantum Motors redefines the future of mobility by combining
            cutting-edge engineering, intelligent energy systems and futuristic
            design. Every vehicle is crafted to deliver exceptional performance
            without compromising sustainability.
          </p>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            From autonomous technologies to next-generation propulsion, our
            mission is to create vehicles that inspire innovation, push
            technological boundaries and shape tomorrow's world.
          </p>

          {/* Valores */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
            <div>
              <h3 className="font-orbitron text-lg uppercase text-white">
                Innovation
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Advanced engineering designed to shape the future.
              </p>
            </div>

            <div>
              <h3 className="font-orbitron text-lg uppercase text-white">
                Sustainability
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Smart energy solutions for a cleaner tomorrow.
              </p>
            </div>

            <div>
              <h3 className="font-orbitron text-lg uppercase text-white">
                Performance
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                Premium driving experiences without limits.
              </p>
            </div>
          </div>
        </div>

        {/* Imagen */}
        <div className="relative">
          <div className="car-glow absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />

          <Image
            src="/images/home/about_us.png"
            alt="Quantum Motors"
            width={1200}
            height={900}
            className="vehicle-image about-image relative z-10 w-full object-cover h-[45em]"
          />
        </div>
      </div>
    </section>
  );
}
