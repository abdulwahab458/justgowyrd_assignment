import type { WorkCategory } from "../types/assignment.ts";

// The assignment JSON has work types but no category field; maintain the category mapping here.
export const WORK_TYPE_CATEGORIES: Record<string, Exclude<WorkCategory, "all">> =
  {
    "Shoot Prep": "shoots",
    Thumbnail: "post",
    "Caption Copy": "post",
    "Sound Mix": "post",
    Storyboard: "post",
    Script: "post",
    "Edit Feedback": "post",
    "Colour Grade": "post",
    "Online Cut": "post",
    "Offline Cut": "post",
    "Final Delivery": "deliveries",
  };

export const WORK_CATEGORY_OPTIONS: {
  value: WorkCategory;
  label: string;
}[] = [
  { value: "all", label: "All Work" },
  { value: "shoots", label: "Shoots" },
  { value: "post", label: "Post" },
  { value: "deliveries", label: "Deliveries" },
];

export function parseWorkCategory(value: string): WorkCategory {
  const option = WORK_CATEGORY_OPTIONS.find((candidate) => candidate.value === value);
  if (!option) {
    throw new Error(`Unsupported work category "${value}".`);
  }
  return option.value;
}

export function getWorkCategory(
  workType: string,
): Exclude<WorkCategory, "all"> {
  const category = WORK_TYPE_CATEGORIES[workType];
  if (!category) {
    throw new Error(`No category mapping exists for work type "${workType}".`);
  }
  return category;
}
