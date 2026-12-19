import { CalendarDays, CircleAlert, Tag } from "lucide-react";
import { GripVertical } from "lucide-react";
import { useDraggable } from "@dnd-kit/core";
import type { Person, WorkItem } from "../types/assignment";
import { OwnerAvatars } from "./OwnerAvatars";
import { PriorityBadge } from "./PriorityBadge";
import { getDaysOverdue, isOverdue } from "../utils/workItemSorting";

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
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    isDragging,
  } = useDraggable({ id: item.id });
  const overdue = isOverdue(item, today);
  const daysOverdue = getDaysOverdue(item, today);

  return (
    <article
      className={`group relative cursor-default rounded-lg border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.025] transition duration-150 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md hover:shadow-slate-900/[0.07] dark:border-slate-700 dark:bg-slate-900 dark:hover:border-slate-500 dark:hover:shadow-black/30 ${
        isDragging ? "opacity-0" : ""
      }`}
      ref={setNodeRef}
    >
      <button
        aria-label={`Drag ${item.title}`}
        className="absolute right-2 top-2 flex h-6 w-6 cursor-grab touch-none items-center justify-center rounded text-slate-300 opacity-100 transition hover:bg-slate-100 hover:text-slate-600 sm:opacity-0 focus:opacity-100 group-hover:opacity-100 active:cursor-grabbing dark:text-slate-500 dark:hover:bg-slate-700 dark:hover:text-slate-200"
        ref={setActivatorNodeRef}
        type="button"
        {...attributes}
        {...listeners}
      >
        <GripVertical aria-hidden="true" size={14} />
      </button>
      <WorkCardContent
        item={item}
        peopleByInitials={peopleByInitials}
        today={today}
        daysOverdue={daysOverdue}
        overdue={overdue}
      />
    </article>
  );
}

export function WorkCardPreview({
  item,
  peopleByInitials,
  today,
}: WorkCardProps) {
  const overdue = isOverdue(item, today);
  const daysOverdue = getDaysOverdue(item, today);

  return (
    <article
      aria-hidden="true"
      className="w-[232px] rotate-1 cursor-grabbing rounded-lg border border-blue-300 bg-white p-3 shadow-xl shadow-slate-900/20 dark:border-blue-700 dark:bg-slate-900 dark:shadow-black/50"
    >
      <WorkCardContent
        item={item}
        peopleByInitials={peopleByInitials}
        today={today}
        daysOverdue={daysOverdue}
        overdue={overdue}
      />
    </article>
  );
}

interface WorkCardContentProps extends WorkCardProps {
  overdue: boolean;
  daysOverdue: number;
}

function WorkCardContent({
  item,
  peopleByInitials,
  overdue,
  daysOverdue,
}: WorkCardContentProps) {
  return (
    <>
      <div className="mb-2 flex items-center justify-between gap-2 pr-6">
        <span className="font-mono text-[9px] font-medium tracking-wide text-slate-400 dark:text-slate-500">
          {item.id}
        </span>
        <PriorityBadge priority={item.priority} />
      </div>

      <h4 className="line-clamp-2 text-[11px] font-semibold leading-[1.45] text-slate-800 group-hover:text-slate-950 dark:text-slate-200 dark:group-hover:text-white">
        {item.title}
      </h4>

      <div className="mt-2 flex min-w-0 items-center gap-1.5 text-[10px] text-slate-500 dark:text-slate-400">
        <span className="truncate font-medium text-slate-600 dark:text-slate-300">{item.client}</span>
        <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
          /
        </span>
        <span className="truncate">{item.brand}</span>
      </div>

      <div className="mt-3 flex items-center gap-1.5 border-t border-slate-100 pt-2.5 text-[9px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
        <Tag aria-hidden="true" size={11} className="shrink-0 text-slate-400 dark:text-slate-500" />
        <span className="truncate">{item.type}</span>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
        <OwnerAvatars
          owners={item.owners}
          peopleByInitials={peopleByInitials}
          workItemId={item.id}
        />
        <div className="flex min-w-0 flex-col items-end gap-0.5">
          <span className="inline-flex items-center gap-1 text-[9px] font-medium text-slate-500 dark:text-slate-400">
            <CalendarDays aria-hidden="true" size={11} />
            Due {formatDueDate(item.due)}
          </span>
          {overdue && (
            <span
              aria-label={`${daysOverdue} ${daysOverdue === 1 ? "day" : "days"} overdue`}
              className="inline-flex items-center gap-1 text-[9px] font-semibold text-rose-600 dark:text-rose-400"
            >
              <CircleAlert aria-hidden="true" size={10} />
              {daysOverdue} {daysOverdue === 1 ? "day" : "days"} overdue
            </span>
          )}
        </div>
      </div>
    </>
  );
}
