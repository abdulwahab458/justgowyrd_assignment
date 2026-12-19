import {
  CircleCheck,
  CircleDashed,
  Clock3,
  Eye,
  OctagonAlert,
  MoveRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface WorkItem {
  id: string;
  status: string;
}

interface KanbanBoardProps {
  items: WorkItem[];
  completionPercent: number;
  completedCount: number;
}

const columns: {
  key: string;
  label: string;
  icon: LucideIcon;
  color: string;
  pill: string;
  accent: string;
  description: string;
}[] = [
  {
    key: "todo",
    label: "To Do",
    icon: CircleDashed,
    color: "text-slate-500",
    pill: "bg-slate-100 text-slate-600",
    accent: "bg-slate-400",
    description: "Ready to get started",
  },
  {
    key: "in_progress",
    label: "In Progress",
    icon: Clock3,
    color: "text-blue-600",
    pill: "bg-blue-50 text-blue-700",
    accent: "bg-blue-500",
    description: "Currently underway",
  },
  {
    key: "client_review",
    label: "Client Review",
    icon: Eye,
    color: "text-violet-600",
    pill: "bg-violet-50 text-violet-700",
    accent: "bg-violet-500",
    description: "Waiting for feedback",
  },
  {
    key: "blocked",
    label: "Blocked",
    icon: OctagonAlert,
    color: "text-rose-600",
    pill: "bg-rose-50 text-rose-700",
    accent: "bg-rose-500",
    description: "Needs attention",
  },
  {
    key: "done",
    label: "Done",
    icon: CircleCheck,
    color: "text-emerald-600",
    pill: "bg-emerald-50 text-emerald-700",
    accent: "bg-emerald-500",
    description: "Across the finish line",
  },
];

export function KanbanBoard({
  items,
  completionPercent,
  completedCount,
}: KanbanBoardProps) {
  return (
    <div className="-mx-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10">
      <div className="min-w-[1050px]">
        <div className="mb-3 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm shadow-slate-900/[0.02]">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
              <MoveRight size={16} />
            </span>
            <div>
              <h2 className="text-xs font-semibold text-slate-800">
                Production board
              </h2>
              <p className="mt-0.5 text-[10px] text-slate-400">
                Work moves from brief to delivery
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-[10px] font-medium text-slate-600">
                {completedCount} complete
              </p>
              <p className="mt-0.5 text-[9px] text-slate-400">
                {completionPercent}% of all jobs
              </p>
            </div>
            <div
              aria-label={`${completionPercent}% complete`}
              className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100 sm:w-28"
              role="img"
            >
              <div
                className="h-full rounded-full bg-emerald-500 transition-[width]"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-5 gap-4">
        {columns.map(({ key, label, icon: Icon, color, pill, accent, description }) => {
          const count = items.filter((item) => item.status === key).length;
          return (
            <section
              aria-label={`${label}: ${count} jobs`}
              className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm shadow-slate-900/[0.02]"
              key={key}
            >
              <div className={`h-1 ${accent}`} />
              <div className="flex h-[60px] items-center justify-between border-b border-slate-100 px-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${pill}`}>
                    <Icon
                      aria-hidden="true"
                      className={color}
                      size={15}
                      strokeWidth={1.9}
                    />
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-[11px] font-semibold text-slate-700">
                      {label}
                    </h3>
                    <p className="mt-0.5 truncate text-[9px] text-slate-400">
                      {description}
                    </p>
                  </div>
                </div>
                <span className={`ml-2 flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md px-1.5 text-[10px] font-semibold ${pill}`}>
                  {count}
                </span>
              </div>
              <div className="min-h-[255px] bg-slate-50/70 p-3">
                <div className="flex min-h-[170px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-white/80 px-4 text-center">
                  <span className={`mb-3 flex h-10 w-10 items-center justify-center rounded-full ${pill}`}>
                    <Icon aria-hidden="true" size={17} />
                  </span>
                  <p className="text-[11px] font-medium text-slate-600">
                    {count === 0 ? "Nothing here yet" : `${count} jobs in this lane`}
                  </p>
                  <p className="mt-1.5 max-w-[145px] text-[10px] leading-4 text-slate-400">
                    Job cards and workflow details will appear here.
                  </p>
                </div>
              </div>
            </section>
          );
        })}
        </div>
      </div>
    </div>
  );
}
