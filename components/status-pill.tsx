import { getStatusConfig } from "@/lib/utils";
import type { StatusLevel } from "@/types/index";

type StatusPillProps = {
  status?: StatusLevel | string | null;
  badgeText?: string | null;
};

export function StatusPill({ status, badgeText }: StatusPillProps) {
  const config = getStatusConfig(status);

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${config.badge}`}
    >
      <span className={`h-2 w-2 rounded-full ${config.dot}`} />
      {badgeText?.trim() || config.label}
    </span>
  );
}
