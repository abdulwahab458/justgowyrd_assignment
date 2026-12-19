import { useState } from "react";
import { DashboardHeader } from "./components/DashboardHeader";
import { FilterToolbar } from "./components/FilterToolbar";
import { KanbanBoard } from "./components/KanbanBoard";
import { Sidebar } from "./components/Sidebar";
import { SummaryCard } from "./components/SummaryCard";
import { peopleAndClients, workItems } from "./data/assignmentData";

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const items = workItems.items;
  const overdueCount = items.filter(
    (item) => item.status !== "done" && item.due < workItems.today,
  ).length;
  const blockedCount = items.filter((item) => item.status === "blocked").length;
  const reviewCount = items.filter(
    (item) => item.status === "client_review",
  ).length;
  const completedCount = items.filter((item) => item.status === "done").length;
  const completionPercent =
    items.length === 0 ? 0 : Math.round((completedCount / items.length) * 100);
  const snapshotDate = new Date(`${workItems.today}T00:00:00`).toLocaleDateString(
    "en",
    { month: "short", day: "numeric", year: "numeric" },
  );

  return (
    <div className="min-h-screen bg-[#f7f8fa] text-slate-900">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        clients={peopleAndClients.clients}
        teamCount={peopleAndClients.people.length}
      />
      {sidebarOpen && (
        <button
          aria-label="Close navigation"
          className="fixed inset-0 z-30 bg-slate-950/30 md:hidden"
          onClick={() => setSidebarOpen(false)}
          type="button"
        />
      )}

      <main className="min-h-screen md:ml-64">
        <DashboardHeader
          onMenuClick={() => setSidebarOpen(true)}
          team={peopleAndClients.people}
        />

        <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-7 sm:px-8 lg:px-10">
          <section aria-label="Work overview">
            <div className="mb-4 flex items-end justify-between gap-4">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Work health
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  A quick pulse on your team's production pipeline
                </p>
              </div>
              <span className="hidden rounded-full border border-slate-200 bg-white px-3 py-1.5 text-[10px] font-medium text-slate-500 sm:inline">
                Snapshot · {snapshotDate}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
              <SummaryCard
                label="Total jobs"
                value={items.length}
                detail={`${peopleAndClients.clients.length} clients · ${peopleAndClients.people.length} team members`}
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
              categories={[...new Set(items.map((item) => item.type))]}
              clients={peopleAndClients.clients.map((client) => client.name)}
            />
          </section>

          <section aria-label="Work by status" className="mt-5">
            <KanbanBoard
              items={items}
              completionPercent={completionPercent}
              completedCount={completedCount}
            />
          </section>
        </div>
      </main>
    </div>
  );
}
