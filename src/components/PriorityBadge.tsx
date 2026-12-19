import { ArrowDown, ArrowUp, ChevronsUp, Minus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Priority } from "../types/assignment";

const PRIORITY_STYLES: Record<
  Priority,
  { label: string; icon: LucideIcon; className: string }
> = {
  low: {
    label: "Low",
    icon: ArrowDown,
    className: "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300",
  },
  normal: {
    label: "Normal",
    icon: Minus,
    className: "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300",
  },
  high: {
    label: "High",
    icon: ArrowUp,
    className: "bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300",
  },
  urgent: {
    label: "Urgent",
    icon: ChevronsUp,
    className: "bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300",
  },
};

interface PriorityBadgeProps {
  priority: Priority;
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const { label, icon: Icon, className } = PRIORITY_STYLES[priority];

  return (
    <span
      aria-label={`${label} priority`}
      className={`inline-flex shrink-0 items-center gap-1 rounded px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-wide ${className}`}
    >
      <Icon aria-hidden="true" size={10} strokeWidth={2.2} />
      {label}
    </span>
  );
}
