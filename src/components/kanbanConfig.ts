import {
  CircleCheck,
  CircleDashed,
  Clock3,
  Eye,
  OctagonAlert,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { WorkStatus } from "../types/assignment";

export interface KanbanColumnDefinition {
  status: WorkStatus;
  label: string;
  description: string;
  icon: LucideIcon;
  color: string;
  pill: string;
  accent: string;
}

export const KANBAN_COLUMNS: KanbanColumnDefinition[] = [
  {
    status: "todo",
    label: "To Do",
    description: "Ready to get started",
    icon: CircleDashed,
    color: "text-slate-500",
    pill: "bg-slate-100 text-slate-600",
    accent: "bg-slate-400",
  },
  {
    status: "in_progress",
    label: "In Progress",
    description: "Currently underway",
    icon: Clock3,
    color: "text-blue-600",
    pill: "bg-blue-50 text-blue-700",
    accent: "bg-blue-500",
  },
  {
    status: "client_review",
    label: "Client Review",
    description: "Waiting for feedback",
    icon: Eye,
    color: "text-violet-600",
    pill: "bg-violet-50 text-violet-700",
    accent: "bg-violet-500",
  },
  {
    status: "blocked",
    label: "Blocked",
    description: "Needs attention",
    icon: OctagonAlert,
    color: "text-rose-600",
    pill: "bg-rose-50 text-rose-700",
    accent: "bg-rose-500",
  },
  {
    status: "done",
    label: "Done",
    description: "Across the finish line",
    icon: CircleCheck,
    color: "text-emerald-600",
    pill: "bg-emerald-50 text-emerald-700",
    accent: "bg-emerald-500",
  },
];
