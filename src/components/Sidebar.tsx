import {
  BarChart3,
  BriefcaseBusiness,
  ChevronDown,
  CircleHelp,
  LayoutDashboard,
  Settings,
  UsersRound,
  X,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  clients: { name: string }[];
  teamCount: number;
}

const navigation: { label: string; icon: LucideIcon }[] = [
  { label: "All Work", icon: LayoutDashboard },
  { label: "My Work", icon: BriefcaseBusiness },
  { label: "Clients", icon: UsersRound },
  { label: "Team", icon: UsersRound },
  { label: "Reports", icon: BarChart3 },
];

export function Sidebar({ isOpen, onClose, clients, teamCount }: SidebarProps) {
  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 dark:border-slate-800 dark:bg-slate-900 ${
        isOpen ? "translate-x-0" : "-translate-x-full"
      }`}
    >
      <div className="flex h-[72px] items-center justify-between border-b border-slate-100 px-6 dark:border-slate-800">
        <div aria-label="Studio home" className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sm font-bold tracking-tight text-white dark:bg-slate-700">
            W
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            Workroom
          </span>
        </div>
        <button
          aria-label="Close navigation"
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
          onClick={onClose}
          type="button"
        >
          <X size={18} />
        </button>
      </div>

      <div className="px-4 pt-5">
        <button
          className="flex w-full items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-left hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
          type="button"
        >
          <span className="flex items-center gap-2.5">
            <span             className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-100 text-xs font-semibold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
              S
            </span>
            <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Studio</span>
          </span>
          <ChevronDown size={15} className="text-slate-400 dark:text-slate-500" />
        </button>
      </div>

      <nav aria-label="Main navigation" className="flex-1 px-4 pt-6">
        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
          Workspace
        </p>
        <div className="space-y-1">
          {navigation.map(({ label, icon: Icon }) => {
            const active = label === "All Work";
            return (
              <button
                aria-current={active ? "page" : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium transition-colors ${
                  active
                    ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-slate-100"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                }`}
                key={label}
                onClick={onClose}
                type="button"
              >
                <Icon
                  aria-hidden="true"
                  size={17}
                  strokeWidth={active ? 2.2 : 1.8}
                />
                <span className="flex-1">{label}</span>
                {label === "Clients" && (
                  <span className="rounded-md bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-700 dark:text-slate-300">
                    {clients.length}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="mb-2 mt-8 flex items-center justify-between px-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
            Clients
          </p>
          <span className="text-[10px] text-slate-400 dark:text-slate-500">{clients.length}</span>
        </div>
        <div className="space-y-1">
          {clients.map((client, index) => (
            <button
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-[12px] text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              key={client.name}
              onClick={onClose}
              type="button"
            >
              <span
                className={`flex h-6 w-6 items-center justify-center rounded-md text-[9px] font-semibold ${
                  index % 2 === 0
                    ? "bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300"
                    : "bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300"
                }`}
              >
                {client.name.charAt(0)}
              </span>
              <span className="truncate">{client.name}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="border-t border-slate-100 p-4 dark:border-slate-800">
        <div className="mb-3 flex items-center gap-3 rounded-lg bg-slate-50 p-3 dark:bg-slate-800">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 dark:bg-slate-700 dark:text-slate-200">
            {teamCount}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-medium text-slate-800 dark:text-slate-200">Production team</p>
            <p className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
              {teamCount} members
            </p>
          </div>
        </div>
        <button
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
          onClick={onClose}
          type="button"
        >
          <Settings size={17} strokeWidth={1.8} />
          Settings
        </button>
        <button
          className="mt-1 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13px] font-medium text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800"
          onClick={onClose}
          type="button"
        >
          <CircleHelp size={17} strokeWidth={1.8} />
          Help center
        </button>
      </div>
    </aside>
  );
}
