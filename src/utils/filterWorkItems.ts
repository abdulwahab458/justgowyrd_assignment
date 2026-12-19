import type {
  Person,
  WorkCategory,
  WorkItem,
} from "../types/assignment.ts";
import {
  getWorkCategory,
  WORK_CATEGORY_OPTIONS,
} from "./workCategories.ts";

export interface WorkItemFilters {
  category: WorkCategory;
  client: string;
  search: string;
}

export const DEFAULT_WORK_ITEM_FILTERS: WorkItemFilters = {
  category: "all",
  client: "all",
  search: "",
};

export function getEmptyWorkItemsMessage(
  filters: WorkItemFilters,
): string {
  const criteria: string[] = [];
  const query = filters.search.trim();
  if (query) {
    criteria.push(`search “${query}”`);
  }
  if (filters.category !== "all") {
    const categoryLabel = WORK_CATEGORY_OPTIONS.find(
      (option) => option.value === filters.category,
    )?.label;
    if (!categoryLabel) {
      throw new Error(`Unsupported work category "${filters.category}".`);
    }
    criteria.push(`${categoryLabel} category`);
  }
  if (filters.client !== "all") {
    criteria.push(`client “${filters.client}”`);
  }

  if (criteria.length === 0) {
    return "There are no work items in the current dataset.";
  }

  return `No jobs match ${criteria.join(" and ")}. Try adjusting or clearing the filters.`;
}

export function filterWorkItems(
  items: WorkItem[],
  filters: WorkItemFilters,
  people: Person[],
): WorkItem[] {
  const peopleByInitials = new Map(
    people.map((person) => [person.initials, person]),
  );
  const query = filters.search.trim().toLowerCase();

  return items.filter((item) => {
    if (
      filters.category !== "all" &&
      getWorkCategory(item.type) !== filters.category
    ) {
      return false;
    }

    if (filters.client !== "all" && item.client !== filters.client) {
      return false;
    }

    if (!query) {
      return true;
    }

    const ownerNames = item.owners.map((initials) => {
      const person = peopleByInitials.get(initials);
      if (!person) {
        throw new Error(
          `Work item "${item.id}" references unknown owner initials "${initials}".`,
        );
      }
      return person.name;
    });

    const searchText = [
      item.title,
      item.client,
      item.brand,
      item.type,
      ...ownerNames,
    ]
      .join(" ")
      .toLowerCase();

    return searchText.includes(query);
  });
}
