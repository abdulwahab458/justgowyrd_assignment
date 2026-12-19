import {
  ChevronDown,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import type { WorkCategory } from "../types/assignment";
import {
  parseWorkCategory,
  WORK_CATEGORY_OPTIONS,
} from "../utils/workCategories";

interface FilterToolbarProps {
  clients: string[];
  category: WorkCategory;
  client: string;
  search: string;
  onCategoryChange: (category: WorkCategory) => void;
  onClientChange: (client: string) => void;
  onSearchChange: (search: string) => void;
  onClear: () => void;
}

export function FilterToolbar({
  clients,
  category,
  client,
  search,
  onCategoryChange,
  onClientChange,
  onSearchChange,
  onClear,
}: FilterToolbarProps) {
  const hasActiveFilters =
    category !== "all" || client !== "all" || search.length > 0;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.02] lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center gap-1">
        <button
          aria-pressed="true"
          className="flex h-9 items-center gap-2 rounded-lg bg-slate-900 px-3 text-xs font-medium text-white dark:bg-slate-700 dark:text-slate-100"
          type="button"
        >
          <LayoutGrid size={14} />
          All Work
        </button>
        <button
          aria-label="List view (coming later)"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:text-slate-500 dark:hover:bg-slate-800"
          type="button"
        >
          <List size={16} />
        </button>
        <span className="mx-2 hidden h-6 border-l border-slate-200 sm:block dark:border-slate-700" />
        <span className="hidden items-center gap-1.5 px-2 text-[11px] text-slate-400 sm:flex dark:text-slate-500">
          <SlidersHorizontal size={13} />
          Filter by
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-[145px] flex-1 sm:flex-none">
          <span className="sr-only">Filter by category</span>
          <select
            aria-label="Filter by category"
            className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-xs text-slate-600 outline-none hover:bg-slate-50 focus:border-slate-400 sm:w-[155px] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            onChange={(event) =>
              onCategoryChange(parseWorkCategory(event.target.value))
            }
            value={category}
          >
            {WORK_CATEGORY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            size={14}
          />
        </label>
        <label className="relative min-w-[140px] flex-1 sm:flex-none">
          <span className="sr-only">Filter by client</span>
          <select
            aria-label="Filter by client"
            className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-xs text-slate-600 outline-none hover:bg-slate-50 focus:border-slate-400 sm:w-[155px] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            onChange={(event) => onClientChange(event.target.value)}
            value={client}
          >
            <option value="all">All clients</option>
            {clients.map((client) => (
              <option key={client} value={client}>
                {client}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            size={14}
          />
        </label>
        <label className="relative min-w-[150px] flex-1 sm:w-40 sm:flex-none">
          <span className="sr-only">Search jobs</span>
          <Search
            aria-hidden="true"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            size={14}
          />
          <input
            aria-label="Search jobs"
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:placeholder:text-slate-500 dark:focus:border-slate-500"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search jobs..."
            type="search"
            value={search}
          />
        </label>
        <button
          className="flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-40 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          disabled={!hasActiveFilters}
          onClick={onClear}
          type="button"
        >
          <X size={14} />
          <span className="hidden sm:inline">Clear filters</span>
          <span className="sm:hidden">Clear</span>
        </button>
      </div>
    </div>
  );
}
