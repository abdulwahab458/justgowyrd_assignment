import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  DEFAULT_WORK_ITEM_FILTERS,
  filterWorkItems,
  getEmptyWorkItemsMessage,
} from "../src/utils/filterWorkItems.ts";
import { getWorkCategory } from "../src/utils/workCategories.ts";

const workItems = JSON.parse(
  readFileSync(new URL("../data/work-items.json", import.meta.url), "utf8"),
);
const { people } = JSON.parse(
  readFileSync(
    new URL("../data/people-and-clients.json", import.meta.url),
    "utf8",
  ),
);

function filter({ category = "all", client = "all", search = "" } = {}) {
  return filterWorkItems(workItems.items, { category, client, search }, people);
}

test("category mapping covers every source work type", () => {
  for (const type of new Set(workItems.items.map((item) => item.type))) {
    assert.ok(getWorkCategory(type), `Expected a category mapping for ${type}`);
  }
});

test("Shoots and Sunrise Foods filters work together", () => {
  const results = filter({ category: "shoots", client: "Sunrise Foods" });

  assert.equal(results.length, 1);
  assert.ok(results.every((item) => item.client === "Sunrise Foods"));
  assert.ok(results.every((item) => getWorkCategory(item.type) === "shoots"));
});

test("Post and Kestrel Motors filters work together", () => {
  const results = filter({ category: "post", client: "Kestrel Motors" });

  assert.equal(results.length, 8);
  assert.ok(results.every((item) => item.client === "Kestrel Motors"));
  assert.ok(results.every((item) => getWorkCategory(item.type) === "post"));
});

test("Deliveries and Bloom Skincare filters work together", () => {
  const results = filter({
    category: "deliveries",
    client: "Bloom Skincare",
  });

  assert.equal(results.length, 3);
  assert.ok(results.every((item) => item.client === "Bloom Skincare"));
  assert.ok(
    results.every((item) => getWorkCategory(item.type) === "deliveries"),
  );
});

test("search, category, and client filters combine", () => {
  const results = filter({
    category: "post",
    client: "Kestrel Motors",
    search: "Storyboard",
  });

  assert.deepEqual(
    results.map((item) => item.id),
    ["WRD-118"],
  );
});

test("category-only and client-only filters work", () => {
  const shoots = filter({ category: "shoots" });
  const kestrelJobs = filter({ client: "Kestrel Motors" });

  assert.ok(shoots.length > 0);
  assert.ok(shoots.every((item) => getWorkCategory(item.type) === "shoots"));
  assert.equal(kestrelJobs.length, 10);
  assert.ok(kestrelJobs.every((item) => item.client === "Kestrel Motors"));
});

test("search matches title, client, brand, type, and owner name case-insensitively", () => {
  const searchCases = [
    ["storyboard", (item) => item.title.toLowerCase().includes("storyboard")],
    ["sunrise foods", (item) => item.client === "Sunrise Foods"],
    ["sunrise chai", (item) => item.brand === "Sunrise Chai"],
    ["shoot prep", (item) => item.type === "Shoot Prep"],
    [
      "riya menon",
      (item) =>
        item.owners.some(
          (initials) =>
            people.find((person) => person.initials === initials)?.name ===
            "Riya Menon",
        ),
    ],
  ];

  for (const [search, matchesField] of searchCases) {
    const results = filter({ search });
    assert.ok(results.length > 0, `Expected results for "${search}"`);
    assert.ok(
      results.every(matchesField),
      `Every "${search}" result should match the searched field`,
    );
  }
});

test("all-work defaults return the complete source dataset", () => {
  assert.equal(
    filter(DEFAULT_WORK_ITEM_FILTERS).length,
    workItems.items.length,
  );
});

test("empty filter results explain the active criteria and clear action", () => {
  assert.match(
    getEmptyWorkItemsMessage({
      category: "shoots",
      client: "Northwind Telecom",
      search: "nonexistent",
    }),
    /search “nonexistent” and Shoots category and client “Northwind Telecom”/,
  );
  assert.match(
    getEmptyWorkItemsMessage(DEFAULT_WORK_ITEM_FILTERS),
    /no work items/i,
  );
});
