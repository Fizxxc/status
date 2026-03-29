import { formatDate, getStatusConfig } from "@/lib/utils";
import type { SiteSettings, StatusPost } from "@/types/index";
import { StatusPill } from "@/components/status-pill";

export function PublicStatusBoard({
  latestPost,
  posts,
  settings
}: {
  latestPost: StatusPost | null;
  posts: StatusPost[];
  settings: SiteSettings | null;
}) {
  const latestConfig = getStatusConfig(latestPost?.status_type);

  return (
    <main className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
      <section className="card-glass overflow-hidden rounded-3xl p-5 shadow-soft sm:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="mb-2 text-sm font-medium text-brand-700 dark:text-brand-300">
              {settings?.site_tagline ?? "Status terbaru dari admin"}
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {latestPost?.title ?? "Belum ada info terbaru"}
            </h2>
            {latestPost?.summary ? (
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-300 sm:text-base">
                {latestPost.summary}
              </p>
            ) : null}
          </div>
          {latestPost ? (
            <StatusPill status={latestPost.status_type} badgeText={latestPost.badge_text} />
          ) : null}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
          <div className={`rounded-3xl border p-5 ${latestConfig.panel}`}>
            <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700 dark:text-slate-200 sm:text-base">
              {latestPost?.content ??
                "Admin belum mempublikasikan informasi status. Silakan cek lagi nanti."}
            </p>
          </div>

          <div className="rounded-3xl border border-brand-100/70 p-5 dark:border-brand-900/60">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-500 dark:text-slate-400">
              Ringkasan
            </p>
            <div className="mt-4 space-y-4 text-sm text-slate-700 dark:text-slate-200">
              <div>
                <p className="text-slate-500 dark:text-slate-400">Status</p>
                <p className="mt-1 font-semibold">{latestConfig.label}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Dipublikasikan</p>
                <p className="mt-1 font-semibold">{formatDate(latestPost?.published_at ?? latestPost?.updated_at)}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Prioritas</p>
                <p className="mt-1 font-semibold">{latestPost?.priority ?? "-"}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Sumber</p>
                <p className="mt-1 font-semibold">INFO KOGRAPH DARI ADMIN</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {settings?.allow_public_history !== false ? (
        <section className="card-glass rounded-3xl p-5 shadow-soft sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-brand-700 dark:text-brand-300">Riwayat status</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Update publik terbaru</h3>
            </div>
            <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300">
              {posts.length} post
            </span>
          </div>

          <div className="space-y-4">
            {posts.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-brand-200 p-6 text-sm text-slate-500 dark:border-brand-900 dark:text-slate-400">
                Belum ada riwayat status publik.
              </div>
            ) : (
              posts.map((post) => {
                const config = getStatusConfig(post.status_type);
                return (
                  <article
                    key={post.id}
                    className="rounded-3xl border border-brand-100/70 p-4 dark:border-brand-900/60 sm:p-5"
                  >
                    <div className="mb-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <h4 className="text-base font-semibold text-slate-900 dark:text-white">{post.title}</h4>
                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                          {formatDate(post.published_at ?? post.updated_at)}
                        </p>
                      </div>
                      <StatusPill status={post.status_type} badgeText={post.badge_text} />
                    </div>

                    {post.summary ? (
                      <p className="mb-3 text-sm font-medium text-slate-600 dark:text-slate-300">{post.summary}</p>
                    ) : null}

                    <div className={`rounded-2xl border p-4 ${config.panel}`}>
                      <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700 dark:text-slate-200">
                        {post.content}
                      </p>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      ) : null}
    </main>
  );
}
