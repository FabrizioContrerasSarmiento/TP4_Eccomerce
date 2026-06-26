"use client";

import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/categories", label: "Categorias" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/carrito", label: "Carrito" },
  { href: "/login", label: "Login" },
  { href: "/dashboard", label: "Dashboard" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-black backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/"
          className="text-2xl font-extrabold uppercase tracking-[0.3em] text-white transition duration-300 hover:text-cyan-400"
        >
          QUANTUM
        </Link>

        <div className="flex flex-wrap gap-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            >
              <span className="relative z-10">{link.label}</span>

              <span className="absolute left-0 top-0 h-full w-0 bg-cyan-400/10 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
