import {
  closestCorners,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  pointerWithin,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import type {
  CollisionDetection,
  DragEndEvent,
  DragStartEvent,
} from "@dnd-kit/core";
import { MoveRight } from "lucide-react";
import { useState } from "react";
import { createPortal } from "react-dom";
import type { Person, WorkItem, WorkStatus } from "../types/assignment";
import { KanbanColumn } from "./KanbanColumn";
import { KANBAN_COLUMNS } from "./kanbanConfig";
import { sortWorkItems } from "../utils/workItemSorting";
import { WorkCardPreview } from "./WorkCard";

interface KanbanBoardProps {
  items: WorkItem[];
  people: Person[];
  today: string;
  onStatusChange: (itemId: string, status: WorkStatus) => void;
  hasActiveFilters: boolean;
}

function isWorkStatus(value: string): value is WorkStatus {
  return KANBAN_COLUMNS.some((column) => column.status === value);
}

const collisionDetection: CollisionDetection = (args) =>
  args.pointerCoordinates
    ? pointerWithin(args)
    : closestCorners(args);

export function KanbanBoard({
  items,
  people,
  today,
  onStatusChange,
  hasActiveFilters,
}: KanbanBoardProps) {
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const groupedItems: Record<WorkStatus, WorkItem[]> = {
    todo: [],
    in_progress: [],
    client_review: [],
    blocked: [],
    done: [],
  };

  for (const item of items) {
    groupedItems[item.status].push(item);
  }

  const completedCount = groupedItems.done.length;
  const completionPercent =
    items.length === 0 ? 0 : Math.round((completedCount / items.length) * 100);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
    useSensor(KeyboardSensor),
  );
  const peopleByInitials = new Map<string, Person>(
    people.map((person) => [person.initials, person]),
  );
  const renderedItemIds = new Set<string>();

  for (const column of KANBAN_COLUMNS) {
    for (const item of groupedItems[column.status]) {
      if (renderedItemIds.has(item.id)) {
        throw new Error(`Work item "${item.id}" appears in multiple columns.`);
      }
      renderedItemIds.add(item.id);
    }
  }

  if (renderedItemIds.size !== items.length) {
    throw new Error("Not every work item was assigned to a Kanban column.");
  }

  const activeItem = items.find((item) => item.id === activeItemId);

  function handleDragStart(event: DragStartEvent) {
    setActiveItemId(String(event.active.id));
  }

  function handleDragEnd(event: DragEndEvent) {
    setActiveItemId(null);
    if (!event.over || typeof event.over.id !== "string") {
      return;
    }

    const destination = event.over.id;
    if (isWorkStatus(destination)) {
      onStatusChange(String(event.active.id), destination);
    }
  }

  return (
    <DndContext
      collisionDetection={collisionDetection}
      onDragCancel={() => setActiveItemId(null)}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
      sensors={sensors}
    >
      <div
        aria-label="Kanban board. Scroll horizontally to view all status columns."
        className="-mx-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-10 lg:px-10 scrollbar-hidden"
        role="region"
        tabIndex={0}
      >
        <div className="min-w-[1280px]">
          <div className="mb-3 flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm shadow-slate-900/[0.02] dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                <MoveRight size={16} />
              </span>
              <div>
                <h2 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                  Production board
                </h2>
                <p className="mt-0.5 text-[10px] text-slate-400 dark:text-slate-500">
                  Work moves from brief to delivery
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-[10px] font-medium text-slate-600 dark:text-slate-300">
                  {completedCount} complete
                </p>
                <p className="mt-0.5 text-[9px] text-slate-400 dark:text-slate-500">
                  {completionPercent}% of all jobs
                </p>
              </div>
              <div
                aria-label={`${completionPercent}% complete`}
                className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100 sm:w-28 dark:bg-slate-700"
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
            {KANBAN_COLUMNS.map((column) => (
              <KanbanColumn
                column={column}
                items={sortWorkItems(groupedItems[column.status], today)}
                key={column.status}
                peopleByInitials={peopleByInitials}
                today={today}
                hasActiveFilters={hasActiveFilters}
              />
            ))}
          </div>
        </div>
      </div>
      {createPortal(
        <DragOverlay
          dropAnimation={{ duration: 180, easing: "ease" }}
          zIndex={50}
        >
          {activeItem ? (
            <WorkCardPreview
              item={activeItem}
              peopleByInitials={peopleByInitials}
              today={today}
            />
          ) : null}
        </DragOverlay>,
        document.body,
      )}
    </DndContext>
  );
}
