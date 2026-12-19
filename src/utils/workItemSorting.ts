import type { Priority, WorkItem } from "../types/assignment.ts";

const PRIORITY_RANK: Record<Priority, number> = {
  urgent: 0,
  high: 1,
  normal: 2,
  low: 3,
};

const MILLISECONDS_PER_DAY = 24 * 60 * 60 * 1000;

export function isOverdue(
  item: Pick<WorkItem, "due" | "status">,
  today: string,
): boolean {
  return item.status !== "done" && item.due < today;
}

export function getDaysOverdue(
  item: Pick<WorkItem, "due" | "status">,
  today: string,
): number {
  if (!isOverdue(item, today)) {
    return 0;
  }

  const dueTime = Date.parse(`${item.due}T00:00:00Z`);
  const todayTime = Date.parse(`${today}T00:00:00Z`);
  return Math.floor((todayTime - dueTime) / MILLISECONDS_PER_DAY);
}

export function sortWorkItems(items: WorkItem[], today: string): WorkItem[] {
  return [...items].sort((a, b) => {
    const overdueDifference =
      Number(isOverdue(b, today)) - Number(isOverdue(a, today));
    if (overdueDifference !== 0) {
      return overdueDifference;
    }

    const priorityDifference =
      PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
    if (priorityDifference !== 0) {
      return priorityDifference;
    }

    return a.due.localeCompare(b.due);
  });
}
