import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { filterWorkItems } from "../src/utils/filterWorkItems.ts";
import { moveWorkItemToStatus } from "../src/utils/workItemState.ts";

const sourceItems = JSON.parse(
  readFileSync(new URL("../data/work-items.json", import.meta.url), "utf8"),
).items;
const { people } = JSON.parse(
  readFileSync(
    new URL("../data/people-and-clients.json", import.meta.url),
    "utf8",
  ),
);
const statuses = ["todo", "in_progress", "client_review", "blocked", "done"];

test("moves a card between every pair of different statuses immutably", () => {
  for (const from of statuses) {
    for (const to of statuses) {
      if (from === to) {
        continue;
      }

      const originalItem = {
        ...sourceItems[0],
        status: from,
        priority: "high",
        due: "2026-11-17",
      };
      const items = [originalItem];
      const moved = moveWorkItemToStatus(items, originalItem.id, to);

      assert.equal(moved[0].status, to, `${from} -> ${to}`);
      assert.equal(moved[0].priority, "high");
      assert.equal(moved[0].due, "2026-11-17");
      assert.equal(items[0].status, from, "the input array remains unchanged");
      assert.equal(moved.length, 1);
    }
  }
});

test("moving an overdue high-priority item preserves its due date and priority", () => {
  const overdueHigh = {
    ...sourceItems.find((item) => item.status !== "done"),
    status: "blocked",
    priority: "high",
    due: "2026-11-17",
  };
  const moved = moveWorkItemToStatus([overdueHigh], overdueHigh.id, "done");

  assert.equal(moved[0].status, "done");
  assert.equal(moved[0].priority, "high");
  assert.equal(moved[0].due, "2026-11-17");
});

test("moving a card while filters are active keeps it in the filtered board", () => {
  const movedItems = moveWorkItemToStatus(
    sourceItems,
    "WRD-118",
    "client_review",
  );
  const filtered = filterWorkItems(
    movedItems,
    {
      category: "post",
      client: "Kestrel Motors",
      search: "Storyboard",
    },
    people,
  );

  assert.deepEqual(
    filtered.map((item) => [item.id, item.status]),
    [["WRD-118", "client_review"]],
  );
});

test("moving an item updates source and destination status counts", () => {
  const items = sourceItems.map((item) => ({ ...item }));
  const count = (status, data) =>
    data.filter((item) => item.status === status).length;
  const inProgressBefore = count("in_progress", items);
  const clientReviewBefore = count("client_review", items);
  const moved = moveWorkItemToStatus(items, "WRD-119", "client_review");

  assert.equal(count("in_progress", moved), inProgressBefore - 1);
  assert.equal(count("client_review", moved), clientReviewBefore + 1);
  assert.equal(moved.length, items.length);
});

test("moving an unknown item reports an error", () => {
  assert.throws(
    () => moveWorkItemToStatus(sourceItems, "missing-id", "done"),
    /Cannot move unknown work item/,
  );
});
