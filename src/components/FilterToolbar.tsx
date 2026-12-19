import { ChevronDown, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";

interface FilterToolbarProps {
  categories: string[];
  clients: string[];
}

export function FilterToolbar({ categories, clients }: FilterToolbarProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-sm shadow-slate-900/[0.02] lg:flex-row lg:items-center lg:justify-between">
      <div className="flex items-center gap-1">
        <button
          aria-pressed="true"
          className="flex h-9 items-center gap-2 rounded-lg bg-slate-900 px-3 text-xs font-medium text-white"
          type="button"
        >
          <LayoutGrid size={14} />
          All Work
        </button>
        <button
          aria-label="List view (coming later)"
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100"
          type="button"
        >
          <List size={16} />
        </button>
        <span className="mx-2 hidden h-6 border-l border-slate-200 sm:block" />
        <span className="hidden items-center gap-1.5 px-2 text-[11px] text-slate-400 sm:flex">
          <SlidersHorizontal size={13} />
          Filter by
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <label className="relative min-w-[145px] flex-1 sm:flex-none">
          <span className="sr-only">Filter by category</span>
          <select
            aria-label="Filter by category"
            className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-xs text-slate-600 outline-none hover:bg-slate-50 focus:border-slate-400 sm:w-[155px]"
            defaultValue=""
          >
            <option value="">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={14}
          />
        </label>
        <label className="relative min-w-[140px] flex-1 sm:flex-none">
          <span className="sr-only">Filter by client</span>
          <select
            aria-label="Filter by client"
            className="h-9 w-full appearance-none rounded-lg border border-slate-200 bg-white pl-3 pr-8 text-xs text-slate-600 outline-none hover:bg-slate-50 focus:border-slate-400 sm:w-[155px]"
            defaultValue=""
          >
            <option value="">All clients</option>
            {clients.map((client) => (
              <option key={client} value={client}>
                {client}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={14}
          />
        </label>
        <label className="relative min-w-[150px] flex-1 sm:w-40 sm:flex-none">
          <span className="sr-only">Search jobs</span>
          <Search
            aria-hidden="true"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400"
            size={14}
          />
          <input
            aria-label="Search jobs"
            className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8 pr-3 text-xs outline-none placeholder:text-slate-400 focus:border-slate-400"
            placeholder="Search jobs..."
            type="search"
          />
        </label>
        <button
          className="flex h-9 items-center gap-1.5 rounded-lg px-2 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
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
