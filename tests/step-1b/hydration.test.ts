import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";
import { fileURLToPath } from "node:url";

/**
 * `[NQ11]` server render, first half: importing a published Chrono package with
 * no `window` or `document` must not throw and must not create page-global
 * engine state. The hydrate-with-zero-warnings half is rowed in
 * `hydration-matrix.json` (todo, owned by 16-1 for React/Vue/Svelte).
 */

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");

test("[NQ11] every published entry imports without a DOM and creates no page state", async () => {
  const globals = globalThis as unknown as Record<string, unknown>;
  const saved = {
    window: globals.window,
    document: globals.document,
  };
  delete globals.window;
  delete globals.document;
  const symbolsBefore = new Set(Object.getOwnPropertySymbols(globalThis));

  try {
    const entries = readdirSync(path.join(root, "packages"))
      .filter((name) => {
        const manifest = JSON.parse(
          readFileSync(path.join(root, "packages", name, "package.json"), "utf8"),
        ) as { private?: boolean };
        return manifest.private !== true;
      })
      .map((name) => path.join(root, "packages", name, "dist", "index.js"))
      .filter((file) => {
        try {
          readFileSync(file);
          return true;
        } catch {
          return false;
        }
      });
    assert.ok(entries.length > 0, "at least one built published entry");
    const imported: string[] = [];
    for (const entry of entries) {
      const packageDir = path.dirname(path.dirname(entry));
      // A Svelte adapter ships raw `.svelte` files one hop away; importing one
      // needs the Svelte compiler, which is the browser-suite half of this
      // template (`hydration-matrix.json` svelte row, todo).
      const hasSvelte = readdirSync(packageDir, { recursive: true }).some((file) =>
        String(file).endsWith(".svelte"),
      );
      if (hasSvelte) {
        continue;
      }
      await import(pathToFileURL(entry).href);
      imported.push(entry);
    }
    assert.ok(imported.length > 0, "at least one non-Svelte entry imported");
    // Chrono and the engine must stay lazy. The picker adapters still resolve the
    // npm release `@zealakit/overlay-*@1.0.0`, which creates its own
    // `@zealakit/overlay-core/v1/*` state at import time. Plan 08-3 Step 1 links
    // the engine-based Overlay pilot instead; recheck this filter then.
    const added = Object.getOwnPropertySymbols(globalThis)
      .filter((symbol) => !symbolsBefore.has(symbol))
      .map((symbol) => String(symbol))
      .filter((name) => name.includes("@zealakit/chrono") || name.includes("@zealakit/ui-engine"));
    assert.deepEqual(
      added,
      [],
      "importing must not create Chrono or engine page-global state (it is created lazily)",
    );
  } finally {
    for (const [key, value] of Object.entries(saved)) {
      if (value !== undefined) {
        Object.defineProperty(globalThis, key, {
          configurable: true,
          writable: true,
          value,
        });
      }
    }
  }
});
