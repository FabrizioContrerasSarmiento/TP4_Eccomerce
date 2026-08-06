"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Register() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const response = await fetch("/api/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (response.ok) {
      alert("Account created successfully!");
      router.push("/login");
    } else {
      alert(data.message);
    }
  };

  return (
    <div
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 sm:px-6
py-8"
    >
      {/* Glow fondo */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative z-10 w-full max-w-2xl rounded-[40px] border border-cyan-500/20 bg-gradient-to-b from-slate-950 to-black p-12">
        <p className="font-orbitron text-xs uppercase tracking-[0.6em] text-cyan-400">
          Quantum Network
        </p>

        <h1 className="mt-4 font-orbitron text-4xl font-black uppercase leading-none text-white">
          Create Account
        </h1>

        <div className="mt-6 h-px w-32 bg-cyan-500" />

        <form onSubmit={handleRegister} className="mt-8 space-y-5">
          {/* Username */}
          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.3em] text-cyan-300">
              Username
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter username"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.3em] text-cyan-300">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.3em] text-cyan-300">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.3em] text-cyan-300">
              Confirm Password
            </label>

            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
              className="w-full rounded-2xl border border-white/10 bg-white/5 px-5 py-4 text-white outline-none transition focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
            />
          </div>

          <button
            type="submit"
            className="mt-4 w-full rounded-2xl border border-cyan-400/40 bg-cyan-500/10 py-4 font-orbitron uppercase tracking-[0.3em] text-cyan-300 transition hover:bg-cyan-500/20 hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]"
          >
            Create Account
          </button>
        </form>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-slate-500">Already have an account? </p>

          <Link
            href="/login"
            className="mt-2 text-cyan-400 hover:text-cyan-300"
          >
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
