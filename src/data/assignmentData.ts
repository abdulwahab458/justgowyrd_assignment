import rawPeopleAndClients from "../../data/people-and-clients.json";
import rawWorkItems from "../../data/work-items.json";
import type {
  PeopleAndClientsData,
  Priority,
  WorkItemsData,
  WorkStatus,
} from "../types/assignment";

const WORK_STATUSES: readonly WorkStatus[] = [
  "todo",
  "in_progress",
  "client_review",
  "blocked",
  "done",
];
const PRIORITIES: readonly Priority[] = ["low", "normal", "high", "urgent"];
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function requiredString(
  record: Record<string, unknown>,
  key: string,
  context: string,
): string {
  const value = record[key];
  if (typeof value !== "string" || value.length === 0) {
    throw new Error(`${context}.${key} must be a non-empty string.`);
  }
  return value;
}

function requiredStringArray(
  record: Record<string, unknown>,
  key: string,
  context: string,
): string[] {
  const value = record[key];
  if (
    !Array.isArray(value) ||
    !value.every((item): item is string => typeof item === "string")
  ) {
    throw new Error(`${context}.${key} must be an array of strings.`);
  }
  return value;
}

function isWorkStatus(value: string): value is WorkStatus {
  return WORK_STATUSES.some((status) => status === value);
}

function isPriority(value: string): value is Priority {
  return PRIORITIES.some((priority) => priority === value);
}

function parseWorkItems(data: unknown): WorkItemsData {
  if (!isRecord(data) || !Array.isArray(data.items)) {
    throw new Error("work-items.json must contain an items array.");
  }

  const today = requiredString(data, "today", "work-items.json");
  if (!ISO_DATE_PATTERN.test(today)) {
    throw new Error("work-items.json.today must use YYYY-MM-DD format.");
  }

  const seenIds = new Set<string>();
  const items = data.items.map((value, index) => {
    const context = `work-items.json.items[${index}]`;
    if (!isRecord(value)) {
      throw new Error(`${context} must be an object.`);
    }

    const id = requiredString(value, "id", context);
    if (seenIds.has(id)) {
      throw new Error(`Duplicate work item id "${id}" in work-items.json.`);
    }
    seenIds.add(id);

    const status = requiredString(value, "status", context);
    if (!isWorkStatus(status)) {
      throw new Error(`${context}.status has unsupported value "${status}".`);
    }

    const priority = requiredString(value, "priority", context);
    if (!isPriority(priority)) {
      throw new Error(
        `${context}.priority has unsupported value "${priority}".`,
      );
    }

    const due = requiredString(value, "due", context);
    if (!ISO_DATE_PATTERN.test(due)) {
      throw new Error(`${context}.due must use YYYY-MM-DD format.`);
    }

    return {
      id,
      title: requiredString(value, "title", context),
      client: requiredString(value, "client", context),
      brand: requiredString(value, "brand", context),
      type: requiredString(value, "type", context),
      status,
      priority,
      owners: requiredStringArray(value, "owners", context),
      due,
    };
  });

  return { today, items };
}

function parsePeopleAndClients(data: unknown): PeopleAndClientsData {
  if (
    !isRecord(data) ||
    !Array.isArray(data.people) ||
    !Array.isArray(data.clients)
  ) {
    throw new Error(
      "people-and-clients.json must contain people and clients arrays.",
    );
  }

  const people = data.people.map((value, index) => {
    const context = `people-and-clients.json.people[${index}]`;
    if (!isRecord(value)) {
      throw new Error(`${context} must be an object.`);
    }
    return {
      initials: requiredString(value, "initials", context),
      name: requiredString(value, "name", context),
      role: requiredString(value, "role", context),
    };
  });
  const personInitials = new Set(people.map((person) => person.initials));
  if (personInitials.size !== people.length) {
    throw new Error("people-and-clients.json contains duplicate person initials.");
  }

  const clients = data.clients.map((value, index) => {
    const context = `people-and-clients.json.clients[${index}]`;
    if (!isRecord(value)) {
      throw new Error(`${context} must be an object.`);
    }
    return {
      name: requiredString(value, "name", context),
      brands: requiredStringArray(value, "brands", context),
    };
  });

  return { people, clients };
}

export const workItems = parseWorkItems(rawWorkItems);
export const peopleAndClients = parsePeopleAndClients(rawPeopleAndClients);

const personInitials = new Set(peopleAndClients.people.map((person) => person.initials));
for (const item of workItems.items) {
  for (const owner of item.owners) {
    if (!personInitials.has(owner)) {
      throw new Error(
        `Work item "${item.id}" references unknown owner initials "${owner}".`,
      );
    }
  }
}
