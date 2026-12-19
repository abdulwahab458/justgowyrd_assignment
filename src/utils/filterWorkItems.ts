import type {
  Person,
  WorkCategory,
  WorkItem,
} from "../types/assignment.ts";
import { getWorkCategory } from "./workCategories.ts";

export interface WorkItemFilters {
  category: WorkCategory;
  client: string;
  search: string;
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
