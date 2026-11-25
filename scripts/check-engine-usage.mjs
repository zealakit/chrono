#!/usr/bin/env node
/**
 * Engine integration guards for Chrono (plan 08-1 Step 1, from 00-2 §4 / 00-foundation-3).
 *
 * Fails when a package duplicates behaviour the engine owns (NQ2), imports the
 * engine through a private path (NQ7), reads an engine protocol key (NS5), uses
 * an HTML/CSS sink the engine bans (NS3), or declares the engine peer wrongly.
 *
 * Every allow-list entry names the decision or plan step that keeps it, and the
 * list must shrink, never grow, without one.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const ENGINE = "@zealakit/ui-engine";
const PUBLIC_SUBPATHS = new Set([
  ENGINE,
  `${ENGINE}/pointer`,
  `${ENGINE}/keyboard`,
  `${ENGINE}/position`,
  `${ENGINE}/presence`,
  `${ENGINE}/internal`,
  `${ENGINE}/package.json`,
]);
const INTERNAL_PEER_RANGE = "~1.0.0-beta.1";

/**
 * @type {ReadonlyArray<{ file: string; rule: string; reason: string }>}
 */
const ALLOW_LIST = [
  {
    file: "packages/core/src/foundation/store/global-state.ts",
    rule: "global-state",
    reason:
      "the page-global state module is deleted by 08-2, when the drag lock becomes the engine gesture claim",
  },
  {
    file: "packages/core/src/foundation/store/ids.ts",
    rule: "id-counter",
    reason: "08-1 Step 2 moves this counter to the engine createId",
  },
  {
    file: "packages/core/src/foundation/store/ids.ts",
    rule: "global-state",
    reason: "08-1 Step 2 deletes this counter, its last getGlobalState user besides the drag lock",
  },
  {
    file: "packages/core/src/calendar/controllers/shared.ts",
    rule: "id-counter",
    reason: "08-1 Step 2 moves this counter to the engine createId",
  },
  {
    file: "packages/core/src/calendar/controllers/shared.ts",
    rule: "global-state",
    reason: "08-1 Step 2 removes this counter's page-global state",
  },
  {
    file: "packages/core/src/calendar/interaction/drag-pointer.ts",
    rule: "global-state",
    reason: "the one-drag-per-page lock is replaced by the engine claimGesture in 08-2",
  },
  {
    file: "packages/core/src/calendar/controllers/calendar-controller.ts",
    rule: "live-region",
    reason:
      "08-1 records the decision: this is scoped status text on the title, not a page announcement (inventory K)",
  },
  {
    file: "packages/core/src/calendar/controllers/mini-calendar-controller.ts",
    rule: "live-region",
    reason:
      "08-1 records the decision: this is scoped status text on the title, not a page announcement (inventory K)",
  },
  {
    file: "packages/core/src/date/panel/panel-controller.ts",
    rule: "live-region",
    reason:
      "08-1 records the decision: this is scoped status text on the title, not a page announcement (inventory K)",
  },
  {
    file: "packages/picker-react/src/create-picker.tsx",
    rule: "document-pointerdown",
    reason: "08-3 replaces the picker's outside-press listener with an overlay layer",
  },
  {
    file: "packages/picker-svelte/src/picker-root.svelte",
    rule: "document-pointerdown",
    reason: "08-3 replaces the picker's outside-press listener with an overlay layer",
  },
  {
    file: "packages/picker-vue/src/create-picker.ts",
    rule: "document-pointerdown",
    reason: "08-3 replaces the picker's outside-press listener with an overlay layer",
  },
];

const failures = [];
const fail = (code, message) => failures.push(`[${code}] ${message}`);
const allowed = (relative, rule) =>
  ALLOW_LIST.some((entry) => entry.file === relative && entry.rule === rule);

function walk(dir) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const sourceFiles = () =>
  readdirSync(path.join(rootDir, "packages"))
    .flatMap((name) => walk(path.join(rootDir, "packages", name, "src")))
    .filter((file) => /\.(ts|tsx|svelte|mjs)$/.test(file));

const rejects = [
  {
    pattern: /(?:export\s+)?function\s+getGlobalState|getGlobalState\s*\(/g,
    rule: "global-state",
    code: "NQ2",
    what: "reads or defines package page-global state (the engine owns page state)",
  },
  {
    pattern: /Symbol\.for\(\s*[`"']@zealakit\/chrono/g,
    rule: "global-state",
    code: "NQ2",
    what: "defines its own page-global Symbol.for key",
  },
  {
    pattern: /return\s+`\$\{prefix\}-\$\{state\.count\}`/g,
    rule: "id-counter",
    code: "NQ2",
    what: "keeps its own id counter; use the engine createId",
  },
  {
    pattern:
      /["']aria-live["']\s*:|setAttribute\(\s*["']aria-live["']|setAttribute\(\s*["']role["']\s*,\s*["'](?:status|alert)["']/g,
    rule: "live-region",
    code: "NQ2",
    what: "creates its own live region; use the engine announce (or record a K decision)",
  },
  {
    pattern: /document\.addEventListener\(\s*["'](keydown|pointerdown|mousedown)["']/g,
    rule: "document-pointerdown",
    code: "NQ2",
    what: "adds a document-level dismissal listener; register a layer instead",
  },
  {
    pattern: /dangerouslySetInnerHTML|v-html|\{@html\}/g,
    rule: "html-sink",
    code: "NS3",
    what: "framework HTML sink",
  },
  {
    pattern: /\.(inner|outer)HTML\s*=/g,
    rule: "html-sink",
    code: "NS3",
    what: "innerHTML/outerHTML sink",
  },
  {
    pattern: /\bdocument\.write\s*\(|\beval\s*\(|new\s+Function\s*\(/g,
    rule: "html-sink",
    code: "NS3",
    what: "script/code sink",
  },
];

for (const file of sourceFiles()) {
  const relative = path.relative(rootDir, file);
  const source = readFileSync(file, "utf8");

  for (const match of source.matchAll(
    /(?:from\s+|import\s*\()\s*["']([^"']*@zealakit\/ui-engine[^"']*)["']/g,
  )) {
    const specifier = match[1];
    if (!PUBLIC_SUBPATHS.has(specifier)) {
      fail("NQ7", `${relative}: imports "${specifier}" (only public entry points are allowed)`);
    }
  }
  if (/Symbol\.for\(\s*["']@zealakit\/ui-engine/.test(source)) {
    fail("NS5", `${relative}: reads an engine protocol key directly`);
  }

  for (const rule of rejects) {
    rule.pattern.lastIndex = 0;
    for (const match of source.matchAll(rule.pattern)) {
      const line = source.slice(0, match.index).split("\n").length;
      if (!allowed(relative, rule.rule)) {
        fail(rule.code, `${relative}:${line}: ${rule.what}`);
      }
    }
  }
}

// X23: a package that imports the engine /internal subpath pins the minor.
for (const name of readdirSync(path.join(rootDir, "packages"))) {
  const manifestPath = path.join(rootDir, "packages", name, "package.json");
  if (!existsSync(manifestPath)) continue;
  const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  const sources = walk(path.join(rootDir, "packages", name, "src"));
  const importsInternal = sources.some((file) =>
    /@zealakit\/ui-engine\/internal/.test(readFileSync(file, "utf8")),
  );
  if (
    manifest.private !== true &&
    importsInternal &&
    manifest.peerDependencies?.[ENGINE] !== INTERNAL_PEER_RANGE
  ) {
    fail(
      "NS1",
      `packages/${name}/package.json: imports /internal but does not pin "${INTERNAL_PEER_RANGE}" (X23)`,
    );
  }
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  console.error(`\ncheck-engine-usage: ${failures.length} violation(s).`);
  process.exit(1);
}
console.log(
  `check-engine-usage: OK (${sourceFiles().length} source files, ${ALLOW_LIST.length} allow-listed exception(s)).`,
);
