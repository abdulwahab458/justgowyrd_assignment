import type { WorkItem, WorkStatus } from "../types/assignment.ts";

export function moveWorkItemToStatus(
  items: WorkItem[],
  itemId: string,
  status: WorkStatus,
): WorkItem[] {
  const item = items.find((candidate) => candidate.id === itemId);
  if (!item) {
    throw new Error(`Cannot move unknown work item "${itemId}".`);
  }
  if (item.status === status) {
    return items;
  }

  return items.map((candidate) =>
    candidate.id === itemId ? { ...candidate, status } : candidate,
  );
}
