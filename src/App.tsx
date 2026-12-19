import { useMemo, useState } from "react";
import { FlaskConical, SearchX } from "lucide-react";
import { DashboardHeader } from "./components/DashboardHeader";
import { FilterToolbar } from "./components/FilterToolbar";
import { KanbanBoard } from "./components/KanbanBoard";
import { Sidebar } from "./components/Sidebar";
import { SummaryCard } from "./components/SummaryCard";
import { peopleAndClients, workItems } from "./data/assignmentData";
import type { WorkCategory, WorkItem, WorkStatus } from "./types/assignment";
import {
  DEFAULT_WORK_ITEM_FILTERS,
  filterWorkItems,
  getEmptyWorkItemsMessage,
} from "./utils/filterWorkItems";
import { isOverdue } from "./utils/workItemSorting";
import { moveWorkItemToStatus } from "./utils/workItemState";
import { applyTheme, getInitialTheme } from "./utils/theme";
import type { Theme } from "./utils/theme";
import { createStressTestItems } from "./utils/stressTestData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [category, setCategory] = useState<WorkCategory>(
    DEFAULT_WORK_ITEM_FILTERS.category,
  );
  const [client, setClient] = useState(DEFAULT_WORK_ITEM_FILTERS.client);
  const [search, setSearch] = useState(DEFAULT_WORK_ITEM_FILTERS.search);
  const [stressMode, setStressMode] = useState(
    () =>
      import.meta.env.DEV &&
      new URLSearchParams(window.location.search).get("stress") === "1",
  );
  const [items, setItems] = useState<WorkItem[]>(() =>
    stressMode ? createStressTestItems(workItems.items) : workItems.items,
  );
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
  const clearFilters = () => {
    setCategory(DEFAULT_WORK_ITEM_FILTERS.category);
    setClient(DEFAULT_WORK_ITEM_FILTERS.client);
    setSearch(DEFAULT_WORK_ITEM_FILTERS.search);
  };
  const hasActiveFilters =
    category !== DEFAULT_WORK_ITEM_FILTERS.category ||
    client !== DEFAULT_WORK_ITEM_FILTERS.client ||
    search.trim().length > 0;
  const handleStressModeToggle = () => {
    const nextStressMode = !stressMode;
    setStressMode(nextStressMode);
    setItems(
      nextStressMode
        ? createStressTestItems(workItems.items)
        : workItems.items,
    );
    clearFilters();

    const url = new URL(window.location.href);
    if (nextStressMode) {
      url.searchParams.set("stress", "1");
    } else {
      url.searchParams.delete("stress");
    }
    window.history.replaceState(null, "", url);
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
              <div className="flex items-center gap-2">
                {import.meta.env.DEV && (
                  <button
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-[10px] font-medium text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 sm:px-3"
                    onClick={handleStressModeToggle}
                    type="button"
                  >
                    <FlaskConical aria-hidden="true" size={13} />
                    <span>
                      {stressMode ? "Use assignment data" : "Load 5× test data"}
                    </span>
                  </button>
                )}
                <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-medium text-slate-500 sm:inline dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                  Snapshot · {snapshotDate}
                </span>
              </div>
            </div>
            {stressMode && (
              <div
                className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-200"
                role="status"
              >
                <p>
                  Development stress-test data: {items.length} generated cards
                  (5× the original dataset). These are not assignment records.
                </p>
                <span className="font-medium">Changes reset when disabled or refreshed.</span>
              </div>
            )}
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
              onClear={clearFilters}
            />
          </section>

          {filteredItems.length === 0 && (
            <div
              className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              role="status"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <SearchX aria-hidden="true" size={17} />
                </span>
                <div>
                  <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    No matching work
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {getEmptyWorkItemsMessage({ category, client, search })}
                  </p>
                </div>
              </div>
              {hasActiveFilters && (
                <button
                  className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  onClick={clearFilters}
                  type="button"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}

          <section aria-label="Work by status" className="mt-5">
            <KanbanBoard
              items={filteredItems}
              people={peopleAndClients.people}
              today={workItems.today}
              onStatusChange={handleStatusChange}
              hasActiveFilters={hasActiveFilters}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
