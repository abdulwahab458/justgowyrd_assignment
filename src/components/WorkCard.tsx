import { CalendarDays, Tag } from "lucide-react";
import type { Person, WorkItem } from "../types/assignment";
import { OwnerAvatars } from "./OwnerAvatars";
import { PriorityBadge } from "./PriorityBadge";

interface WorkCardProps {
  item: WorkItem;
  peopleByInitials: ReadonlyMap<string, Person>;
  today: string;
}

function formatDueDate(value: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}

export function WorkCard({ item, peopleByInitials, today }: WorkCardProps) {
  const overdue = item.status !== "done" && item.due < today;

  return (
    <article className="group cursor-default rounded-lg border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.025] transition duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md hover:shadow-slate-900/[0.07]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-[9px] font-medium tracking-wide text-slate-400">
          {item.id}
        </span>
        <PriorityBadge priority={item.priority} />
      </div>

      <h4 className="line-clamp-2 text-[11px] font-semibold leading-[1.45] text-slate-800 group-hover:text-slate-950">
        {item.title}
      </h4>

      <div className="mt-2 flex min-w-0 items-center gap-1.5 text-[10px] text-slate-500">
        <span className="truncate font-medium text-slate-600">{item.client}</span>
        <span aria-hidden="true" className="text-slate-300">
          /
        </span>
        <span className="truncate">{item.brand}</span>
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[9px] text-slate-500">
        <Tag aria-hidden="true" size={11} className="shrink-0 text-slate-400" />
        <span className="truncate">{item.type}</span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
        <OwnerAvatars
          owners={item.owners}
          peopleByInitials={peopleByInitials}
          workItemId={item.id}
        />
        <span
          className={`inline-flex shrink-0 items-center gap-1 text-[9px] font-medium ${
            overdue ? "text-rose-600" : "text-slate-500"
          }`}
          title={overdue ? `Overdue since ${formatDueDate(item.due)}` : `Due ${formatDueDate(item.due)}`}
        >
          <CalendarDays aria-hidden="true" size={11} />
          {formatDueDate(item.due)}
        </span>
      </div>
    </article>
  );
}
