import {
  AlertCircle,
  CircleDashed,
  ClipboardList,
  Eye,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type SummaryTone = "slate" | "red" | "amber" | "violet";

interface SummaryCardProps {
  label: string;
  value: number;
  detail: string;
  tone: SummaryTone;
}

const toneStyles: Record<
  SummaryTone,
  {
    icon: LucideIcon;
    iconClass: string;
    valueClass: string;
    borderClass: string;
    washClass: string;
  }
> = {
  slate: {
    icon: ClipboardList,
    iconClass: "bg-slate-100 text-slate-600",
    valueClass: "text-slate-900",
    borderClass: "bg-slate-400",
    washClass: "from-slate-50/80",
  },
  red: {
    icon: AlertCircle,
    iconClass: "bg-rose-50 text-rose-600",
    valueClass: "text-rose-700",
    borderClass: "bg-rose-400",
    washClass: "from-rose-50/70",
  },
  amber: {
    icon: CircleDashed,
    iconClass: "bg-amber-50 text-amber-700",
    valueClass: "text-amber-700",
    borderClass: "bg-amber-400",
    washClass: "from-amber-50/70",
  },
  violet: {
    icon: Eye,
    iconClass: "bg-violet-50 text-violet-700",
    valueClass: "text-violet-700",
    borderClass: "bg-violet-400",
    washClass: "from-violet-50/70",
  },
};

export function SummaryCard({ label, value, detail, tone }: SummaryCardProps) {
  const { icon: Icon, iconClass, valueClass, borderClass, washClass } =
    toneStyles[tone];

  return (
    <article className="group relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.03] transition-shadow hover:shadow-md hover:shadow-slate-900/[0.06]">
      <div className={`absolute inset-y-0 left-0 w-1 ${borderClass}`} />
      <div className={`absolute inset-0 bg-gradient-to-br ${washClass} to-transparent opacity-70`} />
      <div className="relative p-4 pl-5 sm:p-5 sm:pl-6">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <span className={`flex h-8 w-8 items-center justify-center rounded-lg ${iconClass}`}>
            <Icon aria-hidden="true" size={16} strokeWidth={1.8} />
          </span>
        </div>
        <div className="mt-3 flex items-end justify-between gap-2">
          <p className={`text-[28px] font-semibold leading-none tracking-tight ${valueClass}`}>
            {value}
          </p>
          <span className="mb-0.5 text-[9px] font-medium uppercase tracking-[0.12em] text-slate-400">
            Jobs
          </span>
        </div>
        <p className="mt-2 text-[10px] leading-4 text-slate-500 sm:text-[11px]">
          {detail}
        </p>
      </div>
    </article>
  );
}
