import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { filterWorkItems } from "../src/utils/filterWorkItems.ts";
import { sortWorkItems } from "../src/utils/workItemSorting.ts";
import { createStressTestItems } from "../src/utils/stressTestData.ts";
import { moveWorkItemToStatus } from "../src/utils/workItemState.ts";

const sourceData = JSON.parse(
  readFileSync(new URL("../data/work-items.json", import.meta.url), "utf8"),
);
const { people } = JSON.parse(
  readFileSync(
    new URL("../data/people-and-clients.json", import.meta.url),
    "utf8",
  ),
);

test("5x stress data has unique IDs and never alters the source dataset", () => {
  const original = structuredClone(sourceData.items);
  const stressItems = createStressTestItems(sourceData.items);

  assert.equal(stressItems.length, 250);
  assert.equal(new Set(stressItems.map((item) => item.id)).size, 250);
  assert.deepEqual(sourceData.items, original);
  assert.ok(stressItems.slice(50).every((item) => item.title.includes("test copy")));
});

test("stress data remains filterable, sortable, and movable", () => {
  const stressItems = createStressTestItems(sourceData.items);
  const filtered = filterWorkItems(
    stressItems,
    { category: "post", client: "Kestrel Motors", search: "Storyboard" },
    people,
  );
  assert.equal(filtered.length, 5);

  for (const status of [
    "todo",
    "in_progress",
    "client_review",
    "blocked",
    "done",
  ]) {
    const sameStatus = stressItems.filter((item) => item.status === status);
    const sorted = sortWorkItems(sameStatus, sourceData.today);
    assert.equal(sorted.length, sameStatus.length);
    assert.equal(new Set(sorted.map((item) => item.id)).size, sorted.length);
  }

  const moved = moveWorkItemToStatus(
    stressItems,
    "WRD-118",
    "client_review",
  );
  assert.equal(
    moved.filter((item) => item.status === "client_review").length,
    stressItems.filter((item) => item.status === "client_review").length + 1,
  );
});
