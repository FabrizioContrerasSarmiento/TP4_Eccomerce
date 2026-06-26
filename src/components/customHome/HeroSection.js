export default function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src="/images/home/auto.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 flex h-full flex-col justify-center px-6 md:px-16">
        <div className="max-w-3xl ">
          <h1 className="text-5xl font-extrabold uppercase tracking-wider text-white md:text-7xl">
            FUTURISTIC
            <br />
            VEHICLES
          </h1>

          <p className="mt-4 max-w-xl text-gray-300 md:text-lg">
            Discover the next generation of transportation with advanced
            technology, premium design and limitless customization.
          </p>

          <button className="mt-10 rounded-full bg-white px-8 py-3 font-semibold text-black transition hover:scale-105 ">
            Explore Now
          </button>
        </div>

        <div className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-180 text-7xl font-extrabold tracking-widest text-white/20 [writing-mode:vertical-rl] lg:block">
          QUANTUM
        </div>
      </div>
    </section>
  );
}
