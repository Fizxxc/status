"use client";

import { useEffect, useState } from "react";
import { useFormState, useFormStatus } from "react-dom";
import { ThemeToggle } from "@/components/theme-toggle";
import { StatusPill } from "@/components/status-pill";
import { formatDate } from "@/lib/utils";
import type { SiteSettings, StatusPost } from "@/types/index";
import type { AdminActionState } from "../app/admin/action";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:opacity-60"
    >
      {pending ? "Menyimpan..." : "Simpan status"}
    </button>
  );
}

type AdminDashboardProps = {
  userEmail: string;
  posts: StatusPost[];
  settings: SiteSettings | null;
  createStatusPost: (
    prevState: AdminActionState,
    formData: FormData
  ) => Promise<AdminActionState>;
  deleteStatusPost: (formData: FormData) => Promise<void>;
  signOutAdmin: () => Promise<void>;
};

export function AdminDashboard({
  userEmail,
  posts,
  settings,
  createStatusPost,
  deleteStatusPost,
  signOutAdmin,
}: AdminDashboardProps) {
  const [state, formAction] = useFormState(createStatusPost, {});
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (state?.error) setToast(state.error);
    if (state?.success) setToast(state.success);
  }, [state]);

  return (
    <main className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-4 rounded-[2rem] border border-brand-100/80 bg-white/80 p-5 shadow-soft backdrop-blur-xl dark:border-brand-900/60 dark:bg-slate-900/85 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
            Dashboard admin tersembunyi
          </p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
            Kelola info status KOGRAPH
          </h1>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            Login sebagai {userEmail}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <form action={signOutAdmin}>
            <button
              type="submit"
              className="rounded-2xl border border-brand-200 px-4 py-3 text-sm font-semibold dark:border-brand-900"
            >
              Keluar
            </button>
          </form>
        </div>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-[2rem] border border-brand-100/80 bg-white/90 p-5 shadow-soft dark:border-brand-900/60 dark:bg-slate-900/85">
          <p className="text-sm text-slate-500 dark:text-slate-400">Nama situs</p>
          <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
            {settings?.site_name ?? "KOGRAPH Status"}
          </p>
        </div>

        <div className="rounded-[2rem] border border-brand-100/80 bg-white/90 p-5 shadow-soft dark:border-brand-900/60 dark:bg-slate-900/85">
          <p className="text-sm text-slate-500 dark:text-slate-400">Total status</p>
          <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
            {posts.length}
          </p>
        </div>

        <div className="rounded-[2rem] border border-brand-100/80 bg-white/90 p-5 shadow-soft dark:border-brand-900/60 dark:bg-slate-900/85">
          <p className="text-sm text-slate-500 dark:text-slate-400">Dipublikasikan</p>
          <p className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
            {posts.filter((post) => post.is_published).length}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="rounded-[2rem] border border-brand-100/80 bg-white/90 p-5 shadow-soft dark:border-brand-900/60 dark:bg-slate-900/85 sm:p-6">
          <div className="mb-5">
            <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
              Buat status baru
            </p>
            <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
              Form update admin
            </h2>
          </div>

          <form action={formAction} className="space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium">Judul status</label>
              <input
                name="title"
                required
                className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 dark:border-brand-900 dark:bg-slate-950"
                placeholder="Contoh: Semua layanan berjalan normal"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Ringkasan singkat</label>
              <input
                name="summary"
                className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 dark:border-brand-900 dark:bg-slate-950"
                placeholder="Opsional, tampil di halaman utama"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Isi informasi</label>
              <textarea
                name="content"
                required
                rows={6}
                className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 dark:border-brand-900 dark:bg-slate-950"
                placeholder="Tulis informasi status terbaru dari admin..."
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium">Tipe status</label>
                <select
                  name="status_type"
                  defaultValue="info"
                  className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 dark:border-brand-900 dark:bg-slate-950"
                >
                  <option value="info">Info</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="warning">Warning</option>
                  <option value="resolved">Resolved</option>
                  <option value="incident">Incident</option>
                  <option value="update">Update</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">Prioritas</label>
                <select
                  name="priority"
                  defaultValue="1"
                  className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 dark:border-brand-900 dark:bg-slate-950"
                >
                  <option value="1">1 - Normal</option>
                  <option value="2">2 - Rendah</option>
                  <option value="3">3 - Sedang</option>
                  <option value="4">4 - Tinggi</option>
                  <option value="5">5 - Sangat penting</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium">Badge custom</label>
              <input
                name="badge_text"
                className="w-full rounded-2xl border border-brand-200 bg-white px-4 py-3 dark:border-brand-900 dark:bg-slate-950"
                placeholder="Opsional, misal: Normal / Penting"
              />
            </div>

            <div className="grid gap-3">
              <label className="flex items-center gap-3 rounded-2xl border border-brand-100 px-4 py-3 text-sm dark:border-brand-900">
                <input
                  name="is_published"
                  type="checkbox"
                  defaultChecked
                  className="h-4 w-4 rounded border-brand-400"
                />
                Tampilkan ke halaman utama publik
              </label>

              <label className="flex items-center gap-3 rounded-2xl border border-brand-100 px-4 py-3 text-sm dark:border-brand-900">
                <input
                  name="is_pinned"
                  type="checkbox"
                  className="h-4 w-4 rounded border-brand-400"
                />
                Pin status ini di urutan paling atas
              </label>
            </div>

            <SubmitButton />
          </form>

          {toast ? (
            <p className="mt-4 text-sm text-brand-700 dark:text-brand-300">{toast}</p>
          ) : null}
        </section>

        <section className="rounded-[2rem] border border-brand-100/80 bg-white/90 p-5 shadow-soft dark:border-brand-900/60 dark:bg-slate-900/85 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-brand-700 dark:text-brand-300">
                Arsip status
              </p>
              <h2 className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                Update terbaru
              </h2>
            </div>

            <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300">
              {posts.length} item
            </span>
          </div>

          <div className="no-scrollbar max-h-[70vh] space-y-4 overflow-y-auto pr-1">
            {posts.map((post) => (
              <article
                key={post.id}
                className="rounded-3xl border border-brand-100/70 p-4 dark:border-brand-900/60"
              >
                <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {formatDate(post.published_at ?? post.updated_at)}
                    </p>
                  </div>

                  <StatusPill status={post.status_type} badgeText={post.badge_text} />
                </div>

                {post.summary ? (
                  <p className="mb-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                    {post.summary}
                  </p>
                ) : null}

                <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700 dark:text-slate-200">
                  {post.content}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-brand-100 pt-4 dark:border-brand-900">
                  <div className="flex flex-wrap gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{post.is_published ? "Publik" : "Draft"}</span>
                    <span>•</span>
                    <span>{post.is_pinned ? "Pinned" : "Tidak dipin"}</span>
                  </div>

                  <form action={deleteStatusPost}>
                    <input type="hidden" name="id" value={post.id} />
                    <button
                      type="submit"
                      className="rounded-xl border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-600 dark:border-rose-900/70 dark:text-rose-300"
                    >
                      Hapus
                    </button>
                  </form>
                </div>
              </article>
            ))}

            {posts.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-brand-200 p-6 text-sm text-slate-500 dark:border-brand-900 dark:text-slate-400">
                Belum ada status yang dibuat.
              </div>
            ) : null}
          </div>
        </section>
      </div>
    </main>
  );
}