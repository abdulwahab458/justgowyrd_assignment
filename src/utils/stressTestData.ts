import type { WorkItem } from "../types/assignment.ts";

export const STRESS_TEST_MULTIPLIER = 5;

export function createStressTestItems(items: WorkItem[]): WorkItem[] {
  const stressItems = Array.from(
    { length: STRESS_TEST_MULTIPLIER },
    (_, copyIndex) =>
      items.map((item) => ({
        ...item,
        id: copyIndex === 0 ? item.id : `STRESS-${copyIndex + 1}-${item.id}`,
        title:
          copyIndex === 0
            ? item.title
            : `${item.title} · test copy ${copyIndex + 1}`,
        owners: [...item.owners],
      })),
  ).flat();

  if (new Set(stressItems.map((item) => item.id)).size !== stressItems.length) {
    throw new Error("Generated stress-test work item IDs are not unique.");
  }

  return stressItems;
}
