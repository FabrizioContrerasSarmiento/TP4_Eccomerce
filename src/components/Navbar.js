"use client";

import Link from "next/link";
import { useUser } from "@/context/UserContext";
import { useState, useRef, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const { activeUser, logout } = useUser();
  const { clearCart } = useCart();
  const { clearFavorites } = useFavorites();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuRef = useRef(null);
  const router = useRouter();

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(false);
      }

      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-black backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center px-6 py-4">
        <div className="flex flex-1">
          <Link
            href="/"
            className="text-2xl font-extrabold uppercase tracking-[0.3em] text-white transition hover:text-cyan-400"
          >
            QUANTUM
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-3 ">
          <Link
            href="/"
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            Home
          </Link>

          <Link
            href="/categories"
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            Categorias
          </Link>
        </div>

        <div className="hidden md:flex flex-1 justify-end items-center gap-3">
          <Link
            href="/carrito"
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 transition-all hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300"
          >
            <i class="fa-solid fa-cart-shopping text-[1.7em]"></i>
          </Link>

          {activeUser ? (
            <div className="relative" ref={menuRef}>
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="rounded-xl border border-green-500/30 bg-green-500/10 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-green-300 transition hover:bg-green-500/20 cursor-pointer"
              >
                hi {activeUser.name} ▼
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-2 w-64 overflow-hidden rounded-2xl border border-cyan-500/20 bg-[#090909] shadow-[0_0_30px_rgba(34,211,238,0.15)]">
                  <div className="border-b border-cyan-500/20 px-5 py-4">
                    <p className="text-sm font-semibold text-white">
                      {activeUser.name}
                    </p>

                    <p className="mt-1 text-xs text-slate-400">
                      {activeUser.email}
                    </p>
                  </div>

                  <Link
                    href="/profile"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                  >
                    👤
                    <span>My Profile</span>
                  </Link>

                  <Link
                    href="/favoritos"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-3 px-5 py-3 text-sm text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                  >
                    ⭐<span>Favorites</span>
                  </Link>

                  {activeUser?.role === "admin" && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-3 px-5 py-3 text-sm text-slate-300 transition hover:bg-cyan-500/10 hover:text-cyan-300"
                    >
                      📊
                      <span>Dashboard</span>
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      clearFavorites();
                      clearCart();
                      setMenuOpen(false);
                      router.push("/");
                    }}
                    className="flex w-full items-center gap-3 px-5 py-3 text-left text-sm text-red-400 transition hover:bg-red-500/10 cursor-pointer"
                  >
                    🚪
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 px-5 py-2.5 text-[10px] font-semibold uppercase tracking-wider text-slate-300 backdrop-blur-md transition-all duration-300 hover:border-cyan-400/60 hover:bg-cyan-500/10 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            >
              <i class="fa-solid fa-power-off text-[1.5em]"></i>
            </Link>
          )}
        </div>

        <div className="relative md:hidden" ref={mobileMenuRef}>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="ml-auto text-3xl text-cyan-300"
          >
            ☰
          </button>

          {mobileMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-cyan-500/20 bg-black shadow-lg">
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
              >
                Home
              </Link>

              <Link
                href="/categories"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
              >
                Categories
              </Link>

              <Link
                href="/carrito"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
              >
                Carrito
              </Link>

              {!activeUser ? (
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
                >
                  Login
                </Link>
              ) : (
                <>
                  <Link
                    href="/profile"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
                  >
                    My Profile
                  </Link>

                  <Link
                    href="/favoritos"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
                  >
                    Favorites
                  </Link>

                  {activeUser?.role === "admin" && (
                    <Link
                      href="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block px-6 py-4 text-cyan-300 hover:bg-cyan-500/10"
                    >
                      Dashboard
                    </Link>
                  )}

                  <button
                    onClick={() => {
                      logout();
                      clearFavorites();
                      clearCart();
                      setMobileMenuOpen(false);
                      router.push("/");
                    }}
                    className="block w-full px-6 py-4 text-left text-red-400 hover:bg-red-500/10"
                  >
                    Logout
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}
