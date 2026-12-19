import type { Person, WorkItem } from "../types/assignment";
import { useDroppable } from "@dnd-kit/core";
import type { KanbanColumnDefinition } from "./kanbanConfig";
import { WorkCard } from "./WorkCard";

interface KanbanColumnProps {
  column: KanbanColumnDefinition;
  items: WorkItem[];
  peopleByInitials: ReadonlyMap<string, Person>;
  today: string;
  hasActiveFilters: boolean;
}

export function KanbanColumn({
  column,
  items,
  peopleByInitials,
  today,
  hasActiveFilters,
}: KanbanColumnProps) {
  const { label, description, icon: Icon, color, pill, accent } = column;
  const { isOver, setNodeRef } = useDroppable({ id: column.status });

  return (
    <section
      aria-label={`${label}: ${items.length} jobs`}
      className={`min-w-0 overflow-hidden rounded-xl border bg-white shadow-sm shadow-slate-900/[0.02] transition-colors dark:bg-slate-900 ${
        isOver
          ? "border-blue-400 ring-2 ring-blue-100 dark:border-blue-500 dark:ring-blue-950"
          : "border-slate-200 dark:border-slate-700"
      }`}
      ref={setNodeRef}
    >
      <div className={`h-1 ${accent}`} />
      <div className="flex h-[60px] items-center justify-between border-b border-slate-100 px-3 dark:border-slate-800">
        <div className="flex min-w-0 items-center gap-2">
          <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${pill}`}>
            <Icon aria-hidden="true" className={color} size={15} strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-[11px] font-semibold text-slate-700 dark:text-slate-200">
              {label}
            </h3>
            <p className="mt-0.5 truncate text-[9px] text-slate-400 dark:text-slate-500">
              {description}
            </p>
          </div>
        </div>
        <span className={`ml-2 flex h-6 min-w-6 shrink-0 items-center justify-center rounded-md px-1.5 text-[10px] font-semibold ${pill}`}>
          {items.length}
        </span>
      </div>

      <div className="min-h-[280px] bg-slate-50/70 p-2.5 dark:bg-slate-950/60">
        {items.length === 0 ? (
          <div className="flex min-h-[150px] flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-white/80 px-4 text-center dark:border-slate-700 dark:bg-slate-900/80">
            <span className={`mb-3 flex h-9 w-9 items-center justify-center rounded-full ${pill}`}>
              <Icon aria-hidden="true" size={16} />
            </span>
            <p className="text-[11px] font-medium text-slate-600 dark:text-slate-300">
              {hasActiveFilters ? "No matching jobs" : "No jobs in this status"}
            </p>
          </div>
        ) : (
          <div
            aria-label={`${label} task list`}
            className="max-h-[calc(100vh-23rem)] min-h-[280px] space-y-2.5 overflow-y-auto pr-1 scrollbar-hidden"
            role="region"
            tabIndex={0}
          >
            {items.map((item) => (
              <WorkCard
                item={item}
                key={item.id}
                peopleByInitials={peopleByInitials}
                today={today}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
