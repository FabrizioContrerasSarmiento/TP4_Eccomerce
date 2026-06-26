"use client";

export default function Login() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black py-[2em]">
      {/* Glow fondo */}
      <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

      {/* Numero gigante */}
      <div
        className="
          absolute
          left-10
          top-1/2
          -translate-y-1/2
          font-orbitron
          text-[20rem]
          font-black
          leading-none
          text-white/[0.02]
          pointer-events-none
        "
      >
        01
      </div>

      <div
        className="
    relative
    z-10
    w-full
    max-w-2xl
    rounded-[40px]
    border
    border-cyan-500/20
    bg-gradient-to-b
    from-slate-950
    to-black
    p-12
  "
      >
        <p
          className="
            font-orbitron
            text-xs
            uppercase
            tracking-[0.6em]
            text-cyan-400
          "
        >
          Quantum Network
        </p>

        <h1
          className="
            mt-4
            font-orbitron
            text-4xl
            font-black
            uppercase
            leading-none
            text-white
          "
        >
          Access
        </h1>

        <div className="mt-6 h-px w-32 bg-cyan-500" />

        <form className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.3em] text-cyan-300">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter username"
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-5
                py-4
                text-white
                outline-none
                transition
                focus:border-cyan-400
                focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]
              "
            />
          </div>

          <div>
            <label className="mb-2 block font-orbitron text-xs uppercase tracking-[0.3em] text-cyan-300">
              Password
            </label>

            <input
              type="password"
              placeholder="Enter password"
              className="
                w-full
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-5
                py-4
                text-white
                outline-none
                transition
                focus:border-cyan-400
                focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]
              "
            />
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-400">
              <input type="checkbox" />
              Remember Me
            </label>

            <button type="button" className="text-cyan-400 hover:text-cyan-300">
              Recovery
            </button>
          </div>

          <button
            type="submit"
            className="
              mt-4
              w-full
              rounded-2xl
              border
              border-cyan-400/40
              bg-cyan-500/10
              py-4
              font-orbitron
              uppercase
              tracking-[0.3em]
              text-cyan-300
              transition
              hover:bg-cyan-500/20
              hover:shadow-[0_0_40px_rgba(34,211,238,0.4)]
            "
          >
            Authenticate
          </button>
        </form>

        <div className="mt-8 border-t border-white/10 pt-6 text-center">
          <p className="text-slate-500">New Operator?</p>

          <button className="mt-2 text-cyan-400 hover:text-cyan-300">
            Create Account
          </button>
        </div>
      </div>
    </div>
  );
}
