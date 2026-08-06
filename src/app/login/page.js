import Login from "@/components/Login";

export const metadata = {
  title: "Login | Quantum Motors",
  description:
    "Sign in to your Quantum Motors account to manage your profile, favorites, orders and futuristic vehicles.",
};

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-black">
      <Login />
    </main>
  );
}
