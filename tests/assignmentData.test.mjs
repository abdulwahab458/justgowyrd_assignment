import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const workItems = JSON.parse(
  readFileSync(new URL("../data/work-items.json", import.meta.url), "utf8"),
);
const peopleAndClients = JSON.parse(
  readFileSync(
    new URL("../data/people-and-clients.json", import.meta.url),
    "utf8",
  ),
);
const statuses = ["todo", "in_progress", "client_review", "blocked", "done"];
const priorities = ["low", "normal", "high", "urgent"];

test("the source assignment has 50 unique work items", () => {
  assert.equal(workItems.items.length, 50);
  assert.equal(
    new Set(workItems.items.map((item) => item.id)).size,
    workItems.items.length,
  );
});

test("all five listed clients are represented with valid brands", () => {
  assert.equal(peopleAndClients.clients.length, 5);
  const clientNames = peopleAndClients.clients.map((client) => client.name);
  assert.deepEqual(
    [...new Set(workItems.items.map((item) => item.client))].sort(),
    [...clientNames].sort(),
  );

  for (const item of workItems.items) {
    const client = peopleAndClients.clients.find(
      (candidate) => candidate.name === item.client,
    );
    assert.ok(client, `Unknown client on ${item.id}: ${item.client}`);
    assert.ok(
      client.brands.includes(item.brand),
      `Invalid brand on ${item.id}: ${item.brand}`,
    );
  }
});

test("all seven people map to work item owner initials", () => {
  assert.equal(peopleAndClients.people.length, 7);
  const teamInitials = peopleAndClients.people.map((person) => person.initials);
  const ownerInitials = [
    ...new Set(workItems.items.flatMap((item) => item.owners)),
  ];

  assert.deepEqual([...ownerInitials].sort(), [...teamInitials].sort());
  for (const item of workItems.items) {
    for (const initials of item.owners) {
      assert.ok(
        peopleAndClients.people.some((person) => person.initials === initials),
        `Unknown owner on ${item.id}: ${initials}`,
      );
    }
  }
});

test("every job maps to exactly one supported status and priority", () => {
  for (const item of workItems.items) {
    const matchingStatuses = statuses.filter((status) => status === item.status);
    assert.equal(matchingStatuses.length, 1, `Invalid status on ${item.id}`);
    assert.ok(priorities.includes(item.priority), `Invalid priority on ${item.id}`);
  }

  const totalByStatus = statuses.reduce(
    (total, status) =>
      total + workItems.items.filter((item) => item.status === status).length,
    0,
  );
  assert.equal(totalByStatus, workItems.items.length);
  assert.deepEqual(
    [...new Set(workItems.items.map((item) => item.priority))].sort(),
    [...priorities].sort(),
  );
});
