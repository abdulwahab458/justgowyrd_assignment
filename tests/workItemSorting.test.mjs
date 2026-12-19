import assert from "node:assert/strict";
import test from "node:test";
import {
  getDaysOverdue,
  isOverdue,
  sortWorkItems,
} from "../src/utils/workItemSorting.ts";

const today = "2026-11-20";

function item(id, { status = "todo", priority = "normal", due } = {}) {
  return {
    id,
    title: id,
    client: "Test client",
    brand: "Test brand",
    type: "Test type",
    status,
    priority,
    owners: [],
    due,
  };
}

test("overdue normal work ranks above non-overdue urgent work", () => {
  const overdueNormal = item("overdue-normal", {
    priority: "normal",
    due: "2026-11-19",
  });
  const futureUrgent = item("future-urgent", {
    priority: "urgent",
    due: "2026-11-21",
  });

  assert.deepEqual(
    sortWorkItems([futureUrgent, overdueNormal], today).map((job) => job.id),
    ["overdue-normal", "future-urgent"],
  );
});

test("completed work with a past due date is not overdue", () => {
  const completed = item("completed", {
    status: "done",
    due: "2026-11-01",
  });

  assert.equal(isOverdue(completed, today), false);
  assert.equal(getDaysOverdue(completed, today), 0);
});

test("blocked work can be overdue", () => {
  const blocked = item("blocked", {
    status: "blocked",
    due: "2026-11-18",
  });

  assert.equal(isOverdue(blocked, today), true);
  assert.equal(getDaysOverdue(blocked, today), 2);
});

test("overdue work sorts by priority, then earliest due date", () => {
  const jobs = [
    item("normal", { priority: "normal", due: "2026-11-01" }),
    item("high", { priority: "high", due: "2026-11-02" }),
    item("urgent-later", { priority: "urgent", due: "2026-11-10" }),
    item("urgent-first", { priority: "urgent", due: "2026-11-05" }),
  ];

  assert.deepEqual(
    sortWorkItems(jobs, today).map((job) => job.id),
    ["urgent-first", "urgent-later", "high", "normal"],
  );
});

test("jobs with equal priority sort by nearest due date", () => {
  const jobs = [
    item("far", { priority: "high", due: "2026-12-01" }),
    item("near", { priority: "high", due: "2026-11-21" }),
  ];

  assert.deepEqual(
    sortWorkItems(jobs, today).map((job) => job.id),
    ["near", "far"],
  );
});

test("due today is not overdue", () => {
  const dueToday = item("today", { due: today });

  assert.equal(isOverdue(dueToday, today), false);
  assert.equal(getDaysOverdue(dueToday, today), 0);
});
