export default function HeroSection() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/images/home/auto.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/40" />

      <div className="absolute -left-52 top-24 h-[700px] w-[700px] rounded-full bg-cyan-500/20 blur-[170px]" />
      <div className="absolute right-0 bottom-0 h-[600px] w-[600px] rounded-full bg-violet-600/20 blur-[180px]" />
      <div className="absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[140px]" />

      <div className="relative z-20 flex h-full items-center justify-between px-8 md:px-16 lg:px-24">
        <div className="max-w-3xl">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-white/10 px-5 py-2 backdrop-blur-xl">
            <div className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse" />

            <span className="font-orbitron text-xs font-semibold uppercase tracking-[4px] text-cyan-300">
              Quantum • 2026 Collection
            </span>
          </div>

          <h1 className="leading-none">
            <span className="block text-5xl font-light uppercase tracking-[8px] text-gray-300 md:text-4xl">
              Welcome to
            </span>

            <span className="font-orbitron mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-7xl font-black uppercase tracking-wide text-transparent md:text-7xl">
              QUANTUM
            </span>

            <span className="font-orbitron mt-3 block text-4xl font-bold uppercase tracking-[5px] text-white md:text-3xl">
              THE FUTURE IS NOW
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
            Discover the world's most advanced collection of futuristic
            vehicles. Designed with premium engineering, intelligent technology
            and limitless customization for the next generation of drivers.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">
            <button className="group rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-9 py-4 font-bold text-white shadow-[0_0_25px_rgba(34,211,238,.35)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,.6)] font-orbitron">
              Shop Vehicles
            </button>

            <button className="rounded-full border border-white/20 bg-white/10 px-9 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:bg-white hover:text-black">
              Explore Collection
            </button>
          </div>
          <div className="mt-16 flex flex-wrap gap-12">
            <div>
              <h3 className="text-3xl font-bold text-cyan-300 font-orbitron">
                150+
              </h3>
              <p className="mt-1 text-sm uppercase tracking-wider text-gray-400">
                Future Models
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white font-orbitron">
                4.9 ★
              </h3>
              <p className="mt-1 text-sm uppercase tracking-wider text-gray-400">
                Customer Rating
              </p>
            </div>

            <div>
              <h3 className="text-3xl font-bold text-white font-orbitron">
                25K+
              </h3>
              <p className="mt-1 text-sm uppercase tracking-wider text-gray-400">
                Happy Drivers
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 h-64 w-full bg-gradient-to-b from-transparent via-black/30 to-black" />
    </section>
  );
}
