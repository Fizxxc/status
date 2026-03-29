"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { ThemeToggle } from "@/components/theme-toggle";

export function AdminLoginForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      setError("Login gagal. Pastikan akun admin dibuat langsung di Supabase Auth.");
      setLoading(false);
      return;
    }

    const safePath = nextPath === "/admin" ? "/admin" : "/admin";
    router.replace(safePath);
    router.refresh();
    setLoading(false);
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-glass w-full max-w-md rounded-[2rem] p-6 shadow-soft sm:p-8"
      >
        <div className="mb-6">
          <p className="text-sm font-medium text-brand-700 dark:text-brand-300">Akses tersembunyi</p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Admin KOGRAPH</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
            Halaman ini tidak ditampilkan di publik. Hanya akun yang dibuat langsung di Supabase dan
            terdaftar sebagai admin yang bisa masuk.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-2 block text-sm font-medium">Email admin</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500 dark:border-brand-900 dark:bg-slate-950"
              placeholder="admin@kograph.id"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 outline-none transition focus:border-brand-500 dark:border-brand-900 dark:bg-slate-950"
              placeholder="••••••••"
            />
          </div>
          {error ? <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p> : null}
          <button
            disabled={loading}
            className="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Memproses..." : "Masuk dashboard"}
          </button>
        </form>
      </motion.div>
    </main>
  );
}
