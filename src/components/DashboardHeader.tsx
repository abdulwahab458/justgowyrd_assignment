import { Bell, ChevronDown, Menu, Search, Sun } from "lucide-react";

interface DashboardHeaderProps {
  onMenuClick: () => void;
  team: { initials: string; name: string; role: string }[];
  searchValue: string;
  onSearchChange: (search: string) => void;
}

export function DashboardHeader({
  onMenuClick,
  team,
  searchValue,
  onSearchChange,
}: DashboardHeaderProps) {
  const profile = team[0];

  return (
    <header className="flex min-h-[72px] items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8 lg:px-10">
      <div className="flex min-w-0 items-center gap-3">
        <button
          aria-label="Open navigation"
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          onClick={onMenuClick}
          type="button"
        >
          <Menu size={19} />
        </button>
        <div className="min-w-0 py-3">
          <div className="flex items-center gap-2 text-[10px] text-slate-400">
            <span>Workspace</span>
            <span aria-hidden="true">/</span>
            <span className="truncate text-slate-600">All Work</span>
          </div>
          <div className="mt-0.5 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <h1 className="truncate text-lg font-semibold tracking-tight text-slate-900">
              All Work
            </h1>
            <p className="hidden text-[11px] text-slate-500 sm:block">
              Your team's production pipeline, at a glance
            </p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <label className="relative hidden w-52 lg:block">
          <Search
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            size={15}
          />
          <input
            aria-label="Search all work"
            className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-xs text-slate-700 outline-none placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Search anything..."
            type="search"
            value={searchValue}
          />
          <kbd className="absolute right-2.5 top-1/2 hidden -translate-y-1/2 rounded border border-slate-200 bg-white px-1 py-0.5 text-[9px] text-slate-400 xl:inline">
            /
          </kbd>
        </label>

        <button
          aria-label="Theme toggle (coming later)"
          className="hidden h-9 items-center gap-2 rounded-lg border border-slate-200 px-3 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:flex"
          type="button"
        >
          <Sun size={15} />
          <span className="hidden xl:inline">Light</span>
        </button>
        <button
          aria-label="Notifications"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
          type="button"
        >
          <Bell size={17} strokeWidth={1.8} />
          <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full bg-rose-500" />
        </button>
        <span aria-hidden="true" className="mx-1 hidden h-7 border-l border-slate-200 sm:block" />
        <button
          aria-label={`Profile: ${profile.name}`}
          className="flex items-center gap-2 rounded-lg p-1 hover:bg-slate-50"
          type="button"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-100 text-[11px] font-semibold text-amber-900">
            {profile.initials}
          </span>
          <span className="hidden text-left xl:block">
            <span className="block text-xs font-medium text-slate-800">
              {profile.name}
            </span>
            <span className="mt-0.5 block text-[10px] text-slate-500">
              {profile.role}
            </span>
          </span>
          <ChevronDown
            aria-hidden="true"
            className="hidden text-slate-400 xl:block"
            size={14}
          />
        </button>
      </div>
    </header>
  );
}
