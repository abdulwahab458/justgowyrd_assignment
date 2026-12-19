export type WorkStatus =
  | "todo"
  | "in_progress"
  | "client_review"
  | "blocked"
  | "done";

export type Priority = "low" | "normal" | "high" | "urgent";

export type WorkCategory = "all" | "shoots" | "post" | "deliveries";

export interface Person {
  initials: string;
  name: string;
  role: string;
}

export interface Client {
  name: string;
  brands: string[];
}

export interface WorkItem {
  id: string;
  title: string;
  client: string;
  brand: string;
  type: string;
  status: WorkStatus;
  priority: Priority;
  owners: string[];
  due: string;
}

export interface WorkItemsData {
  today: string;
  items: WorkItem[];
}

export interface PeopleAndClientsData {
  people: Person[];
  clients: Client[];
}
