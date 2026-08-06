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

      {/* Glow Effects */}
      <div className="absolute -left-32 top-16 h-[350px] w-[350px] rounded-full bg-cyan-500/20 blur-[100px] md:-left-52 md:top-24 md:h-[700px] md:w-[700px] md:blur-[170px]" />

      <div className="absolute right-0 bottom-0 h-[320px] w-[320px] rounded-full bg-violet-600/20 blur-[110px] md:h-[600px] md:w-[600px] md:blur-[180px]" />

      <div className="absolute left-1/2 top-1/2 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[80px] md:h-[400px] md:w-[400px] md:blur-[140px]" />

      <div className="relative z-20 flex h-full items-center px-6 py-20 sm:px-8 md:px-14 lg:px-24">
        <div className="max-w-3xl text-center md:text-left">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-white/10 px-4 py-2 backdrop-blur-xl md:mb-8 md:px-5">
            <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-cyan-400" />

            <span className="font-orbitron text-[10px] font-semibold uppercase tracking-[3px] text-cyan-300 sm:text-xs md:tracking-[4px]">
              Quantum • 2026 Collection
            </span>
          </div>

          {/* Title */}
          <h1 className="leading-none">
            <span className="block text-3xl font-light uppercase tracking-[4px] text-gray-300 sm:text-4xl md:text-5xl md:tracking-[8px]">
              Welcome to
            </span>

            <span className="font-orbitron mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-5xl font-black uppercase tracking-wide text-transparent sm:text-6xl md:text-7xl">
              QUANTUM
            </span>

            <span className="font-orbitron mt-3 block text-xl font-bold uppercase tracking-[3px] text-white sm:text-2xl md:text-4xl md:tracking-[5px]">
              THE FUTURE IS NOW
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-gray-300 sm:text-lg md:mx-0 md:mt-8 md:max-w-2xl md:text-lg md:leading-8">
            Discover the world's most advanced collection of futuristic
            vehicles. Designed with premium engineering, intelligent technology
            and limitless customization for the next generation of drivers.
          </p>

          {/* Buttons */}
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center md:justify-start md:gap-5 md:mt-12">
            <button className="font-orbitron w-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-8 py-4 font-bold text-white shadow-[0_0_25px_rgba(34,211,238,.35)] transition-all duration-500 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,.6)] sm:w-auto">
              Shop Vehicles
            </button>

            <button className="w-full rounded-full border border-white/20 bg-white/10 px-8 py-4 font-semibold text-white backdrop-blur-xl transition duration-300 hover:bg-white hover:text-black sm:w-auto">
              Explore Collection
            </button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-center md:mt-16 md:justify-start md:gap-12">
            <div>
              <h3 className="font-orbitron text-2xl font-bold text-cyan-300 md:text-3xl">
                150+
              </h3>

              <p className="mt-1 text-xs uppercase tracking-wider text-gray-400 md:text-sm">
                Future Models
              </p>
            </div>

            <div>
              <h3 className="font-orbitron text-2xl font-bold text-white md:text-3xl">
                4.9 ★
              </h3>

              <p className="mt-1 text-xs uppercase tracking-wider text-gray-400 md:text-sm">
                Customer Rating
              </p>
            </div>

            <div>
              <h3 className="font-orbitron text-2xl font-bold text-white md:text-3xl">
                25K+
              </h3>

              <p className="mt-1 text-xs uppercase tracking-wider text-gray-400 md:text-sm">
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
