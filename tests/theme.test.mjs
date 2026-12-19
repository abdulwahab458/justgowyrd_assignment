import assert from "node:assert/strict";
import { afterEach, test } from "node:test";
import { applyTheme, getInitialTheme } from "../src/utils/theme.ts";

const originalDocument = globalThis.document;
const originalWindow = globalThis.window;

function setThemeEnvironment({ datasetTheme, storedTheme, prefersDark }) {
  const values = new Map(
    storedTheme === null ? [] : [["workroom-theme", storedTheme]],
  );
  const meta = {
    content: "",
    setAttribute: (name, value) => {
      if (name === "content") {
        meta.content = value;
      }
    },
  };

  globalThis.document = {
    documentElement: {
      dataset: datasetTheme ? { theme: datasetTheme } : {},
      style: {},
    },
    querySelector: () => meta,
  };
  globalThis.window = {
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
    matchMedia: () => ({ matches: prefersDark }),
  };

  return { meta, values };
}

afterEach(() => {
  globalThis.document = originalDocument;
  globalThis.window = originalWindow;
});

test("saved theme preference takes precedence over system theme", () => {
  setThemeEnvironment({
    datasetTheme: undefined,
    storedTheme: "light",
    prefersDark: true,
  });

  assert.equal(getInitialTheme(), "light");
});

test("first visit follows the system theme", () => {
  setThemeEnvironment({
    datasetTheme: undefined,
    storedTheme: null,
    prefersDark: true,
  });

  assert.equal(getInitialTheme(), "dark");
});

test("theme changes update the document and persist the preference", () => {
  const { meta, values } = setThemeEnvironment({
    datasetTheme: "light",
    storedTheme: null,
    prefersDark: false,
  });

  applyTheme("dark");

  assert.equal(document.documentElement.dataset.theme, "dark");
  assert.equal(document.documentElement.style.colorScheme, "dark");
  assert.equal(meta.content, "#020617");
  assert.equal(values.get("workroom-theme"), "dark");
});
