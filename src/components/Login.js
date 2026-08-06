"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@/context/UserContext";
import { useFavorites } from "@/context/FavoritesContext";

export default function Login() {
  const router = useRouter();
  const { setActiveUser } = useUser();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { syncFavorites } = useFavorites();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();
    console.log(data.user);
    if (response.ok) {
      setError("");

      setActiveUser(data.user);

      await syncFavorites(data.user);

      router.push("/");
    } else {
      setError(data.message);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4
sm:px-6 py-8"
    >
      {loading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="spinner">
            <div className="spinnerin"></div>
          </div>
        </div>
      )}
      {/* Glow fondo */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 w-full max-w-2xl rounded-[24px] sm:rounded-[32px] lg:rounded-[40px] p-6 sm:p-8 lg:p-12 border border-cyan-500/20 bg-gradient-to-b from-slate-950 to-black">
        <p className="font-orbitron text-xs uppercase tracking-[0.3em] sm:tracking-[0.6em] text-cyan-400">
          Quantum Network
        </p>

        <h1 className="mt-4 font-orbitron text-4xl font-black uppercase leading-none text-white">
          Access
        </h1>

        <div className="mt-6 h-px w-32 bg-cyan-500" />

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.15em] sm:tracking-[0.3em] text-cyan-300">
              Email Adress
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="facosa16@hotmail.com"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 sm:px-5 py-3 sm:py-4 text-white outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>

          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.15em] sm:tracking-[0.3em] text-cyan-300">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="123456"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 sm:px-5 py-3 sm:py-4 text-white outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>
          {error && <p className=" text-[1em] text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full rounded-2xl border border-cyan-400/40 bg-cyan-500/10 py-4 font-orbitron uppercase tracking-[0.3em] text-cyan-300 transition hover:bg-cyan-500/20 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Log In
          </button>
        </form>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-slate-500">New User?</p>

          <Link
            href="/register"
            className="mt-2 inline-block text-cyan-400 transition hover:text-cyan-300"
          >
            Create Account
          </Link>
        </div>
      </div>
    </div>
  );
}
