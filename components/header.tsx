import { ThemeToggle } from "@/components/theme-toggle";

export function Header({
  siteName = "KOGRAPH STATUS",
  tagline = "Info status terbaru dari admin"
}: {
  siteName?: string;
  tagline?: string;
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-brand-100/70 bg-white/70 backdrop-blur-xl dark:border-brand-900/40 dark:bg-slate-950/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brand-700 dark:text-brand-300">
            {siteName}
          </p>
          <h1 className="text-base font-semibold text-slate-900 dark:text-white sm:text-lg">{tagline}</h1>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
