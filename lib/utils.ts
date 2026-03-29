import type { StatusLevel } from "@/types/index";

export const statusConfig: Record<
  StatusLevel,
  { label: string; dot: string; badge: string; panel: string }
> = {
  info: {
    label: "Info",
    dot: "bg-emerald-500",
    badge:
      "bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-950/40 dark:text-emerald-300",
    panel: "border-emerald-200/70 bg-emerald-50/70 dark:border-emerald-900/60 dark:bg-emerald-950/20"
  },
  maintenance: {
    label: "Maintenance",
    dot: "bg-amber-500",
    badge:
      "bg-amber-500/10 text-amber-700 ring-amber-600/20 dark:bg-amber-950/40 dark:text-amber-300",
    panel: "border-amber-200/70 bg-amber-50/70 dark:border-amber-900/60 dark:bg-amber-950/20"
  },
  warning: {
    label: "Warning",
    dot: "bg-orange-500",
    badge:
      "bg-orange-500/10 text-orange-700 ring-orange-600/20 dark:bg-orange-950/40 dark:text-orange-300",
    panel: "border-orange-200/70 bg-orange-50/70 dark:border-orange-900/60 dark:bg-orange-950/20"
  },
  resolved: {
    label: "Resolved",
    dot: "bg-teal-500",
    badge:
      "bg-teal-500/10 text-teal-700 ring-teal-600/20 dark:bg-teal-950/40 dark:text-teal-300",
    panel: "border-teal-200/70 bg-teal-50/70 dark:border-teal-900/60 dark:bg-teal-950/20"
  },
  incident: {
    label: "Incident",
    dot: "bg-rose-500",
    badge:
      "bg-rose-500/10 text-rose-700 ring-rose-600/20 dark:bg-rose-950/40 dark:text-rose-300",
    panel: "border-rose-200/70 bg-rose-50/70 dark:border-rose-900/60 dark:bg-rose-950/20"
  },
  update: {
    label: "Update",
    dot: "bg-sky-500",
    badge:
      "bg-sky-500/10 text-sky-700 ring-sky-600/20 dark:bg-sky-950/40 dark:text-sky-300",
    panel: "border-sky-200/70 bg-sky-50/70 dark:border-sky-900/60 dark:bg-sky-950/20"
  }
};

const fallbackConfig = statusConfig.info;

export function getStatusConfig(status?: StatusLevel | string | null) {
  if (!status) return fallbackConfig;
  return statusConfig[status as keyof typeof statusConfig] ?? fallbackConfig;
}

export function formatDate(date: string | Date | null | undefined) {
  if (!date) return "-";
  const parsedDate = date instanceof Date ? date : new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(parsedDate);
}

export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
