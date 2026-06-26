export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/20 bg-black backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-8 text-center md:flex-row md:text-left">
        <div>
          <h2 className="text-xl font-extrabold uppercase tracking-[0.3em] text-white">
            QUANTUM
          </h2>

          <p className="mt-2 text-sm text-slate-400">
            Futuristic Vehicles Experience
          </p>
        </div>

        <div className="flex gap-6 text-sm uppercase tracking-wider">
          <a href="#" className="text-slate-400 transition hover:text-cyan-400">
            Home
          </a>

          <a href="#" className="text-slate-400 transition hover:text-cyan-400">
            Categories
          </a>

          <a href="#" className="text-slate-400 transition hover:text-cyan-400">
            Dashboard
          </a>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-500">
        © 2026 Quantum Motors
      </div>
    </footer>
  );
}
