import { useMemo, useState } from "react";
import { DashboardHeader } from "./components/DashboardHeader";
import { FilterToolbar } from "./components/FilterToolbar";
import { KanbanBoard } from "./components/KanbanBoard";
import { Sidebar } from "./components/Sidebar";
import { SummaryCard } from "./components/SummaryCard";
import { peopleAndClients, workItems } from "./data/assignmentData";
import type { WorkCategory, WorkItem, WorkStatus } from "./types/assignment";
import { filterWorkItems } from "./utils/filterWorkItems";
import { isOverdue } from "./utils/workItemSorting";
import { moveWorkItemToStatus } from "./utils/workItemState";
import { applyTheme, getInitialTheme } from "./utils/theme";
import type { Theme } from "./utils/theme";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [category, setCategory] = useState<WorkCategory>("all");
  const [client, setClient] = useState("all");
  const [search, setSearch] = useState("");
  const [items, setItems] = useState<WorkItem[]>(() => workItems.items);
  const filteredItems = useMemo(
    () =>
      filterWorkItems(
        items,
        { category, client, search },
        peopleAndClients.people,
      ),
    [items, category, client, search],
  );
  const overdueCount = filteredItems.filter((item) =>
    isOverdue(item, workItems.today),
  ).length;
  const blockedCount = filteredItems.filter(
    (item) => item.status === "blocked",
  ).length;
  const reviewCount = filteredItems.filter(
    (item) => item.status === "client_review",
  ).length;
  const filteredClientCount = new Set(
    filteredItems.map((item) => item.client),
  ).size;
  const snapshotDate = new Date(`${workItems.today}T00:00:00`).toLocaleDateString(
    "en",
    { month: "short", day: "numeric", year: "numeric" },
  );
  const handleStatusChange = (itemId: string, status: WorkStatus) => {
    setItems((currentItems) =>
      moveWorkItemToStatus(currentItems, itemId, status),
    );
  };
  const handleThemeToggle = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        clients={peopleAndClients.clients}
        teamCount={peopleAndClients.people.length}
      />
      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          type="button"
        />
      )}

      <main className="min-h-screen lg:ml-64">
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(true)}
          onSearchChange={setSearch}
          searchValue={search}
          theme={theme}
          onThemeToggle={handleThemeToggle}
          team={peopleAndClients.people}
        />

        <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-7 sm:px-8 lg:px-10">
          <section aria-label="Work overview">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Work health
                </h2>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  A quick pulse on your team's production pipeline
                </p>
              </div>
              <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-medium text-slate-500 sm:inline dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                Snapshot · {snapshotDate}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              <SummaryCard
                label="Total jobs"
                value={filteredItems.length}
                detail={`${filteredClientCount} clients · ${peopleAndClients.people.length} team members`}
                tone="slate"
              />
              <SummaryCard
                label="Overdue"
                value={overdueCount}
                detail="Open jobs past their due date"
                tone="red"
              />
              <SummaryCard
                label="Blocked"
                value={blockedCount}
                detail="Waiting on a next step"
                tone="amber"
              />
              <SummaryCard
                label="Client review"
                value={reviewCount}
                detail="With clients for approval"
                tone="violet"
              />
            </div>
          </section>

          <section aria-label="Work filters" className="mt-8">
            <FilterToolbar
              clients={peopleAndClients.clients.map((client) => client.name)}
              category={category}
              client={client}
              search={search}
              onCategoryChange={setCategory}
              onClientChange={setClient}
              onSearchChange={setSearch}
              onClear={() => {
                setCategory("all");
                setClient("all");
                setSearch("");
              }}
            />
          </section>

          <section aria-label="Work by status" className="mt-5">
            <KanbanBoard
              items={filteredItems}
              people={peopleAndClients.people}
              today={workItems.today}
              onStatusChange={handleStatusChange}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
