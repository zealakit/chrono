#!/usr/bin/env node
/**
 * Dependency allowlist for Chrono packages (plan 02 §2.8, guarantees I1–I3).
 *
 *   - Every `packages/*` manifest may only list the dependencies allowed for it
 *     below, in every dependency field. Changing the allowlist needs a plan
 *     change.
 *   - A deny-list gives a clear message for common mistakes (UI libraries,
 *     styling packages, other Zealakit packages).
 *   - Every `package.json` in the repo, examples included, must not use a
 *     `link:`, `file:` or `portal:` specifier that points outside the repo.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { isMain } from "./lib/is-main.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const FIELDS = [
  "dependencies",
  "peerDependencies",
  "optionalDependencies",
  "peerDependenciesMeta",
  "devDependencies",
];

const CORE = "@zealakit/chrono";
/** Peer/dev only while the engine is unpublished (engine D23). */
const ENGINE = "@zealakit/ui-engine";
export const ENGINE_PEER = "^1.0.0-beta.3";
/** X23: a package whose built output imports `/internal` pins the exact beta. */
export const INTERNAL_PEER = "1.0.0-beta.3";
/** Adapter packages that re-export/depend on Core and pass through the engine peer (Decision 4 Option A). */
const ADAPTERS = ["vanilla", "react", "vue", "svelte"];
const TEST_TOOLING = ["happy-dom"];

/** Picker packages (08-4): no dependencies; the Chrono adapter and the engine are peers. */
function picker(framework, peers, devTooling) {
  const pair = [`@zealakit/chrono-${framework}`, ENGINE];
  return {
    dependencies: [],
    peerDependencies: [...pair, ...peers],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, ...pair, ...devTooling],
  };
}

/** @type {Record<string, Record<string, string[]>>} */
const ALLOW = {
  core: {
    dependencies: [],
    peerDependencies: [ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, ENGINE],
  },
  vanilla: {
    dependencies: [],
    peerDependencies: [CORE, ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, CORE, ENGINE],
  },
  react: {
    dependencies: [],
    peerDependencies: ["react", "react-dom", CORE, ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [
      ...TEST_TOOLING,
      "@testing-library/react",
      "@types/react",
      "@types/react-dom",
      "react",
      "react-dom",
      CORE,
      ENGINE,
    ],
  },
  vue: {
    dependencies: [],
    peerDependencies: ["vue", CORE, ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, "@vue/test-utils", "vue", CORE, ENGINE],
  },
  "picker-vanilla": picker("vanilla", [], []),
  "picker-react": picker(
    "react",
    ["react", "react-dom"],
    ["@testing-library/react", "@types/react", "@types/react-dom", "react", "react-dom"],
  ),
  "picker-vue": picker("vue", ["vue"], ["@vue/test-utils", "vue"]),
  "picker-svelte": picker("svelte", ["svelte"], ["@sveltejs/package", "svelte", "svelte-check"]),
  svelte: {
    dependencies: [],
    peerDependencies: ["svelte", CORE, ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, "@sveltejs/package", "svelte", "svelte-check", CORE, ENGINE],
  },
};

const DENY = [
  {
    test: (name) =>
      name.startsWith("@zealakit/") &&
      name !== ENGINE &&
      name !== CORE &&
      !name.startsWith("@zealakit/chrono-"),
    reason: "no other component package may be a dependency (X36)",
  },
  { test: (name) => name.startsWith("@radix-ui/"), reason: "UI library" },
  { test: (name) => name.startsWith("@base-ui"), reason: "UI library" },
  {
    test: (name) => /css/i.test(name),
    reason: "Chrono ships no CSS or styling package",
  },
];

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

const SKIP_DIRS = new Set(["node_modules", "dist", ".next", ".svelte-kit"]);

function findManifests(dir) {
  const found = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || SKIP_DIRS.has(entry.name)) continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...findManifests(full));
    else if (entry.name === "package.json") found.push(full);
  }
  return found;
}

const PATH_PROTOCOL = /^(link|file|portal):(.*)$/;

const SOURCE_EXT = /\.(?:d\.ts|ts|tsx|mts|js|mjs|svelte|vue)$/;
const INTERNAL_IMPORT = /(?:from\s+|import\s*\()\s*["']@zealakit\/ui-engine\/internal["']/;

/** All source text of a package's `src` tree (empty when it does not exist). */
function sourceText(dir) {
  if (!existsSync(dir)) return "";
  const files = [];
  const walk = (current) => {
    for (const entry of readdirSync(current, { withFileTypes: true })) {
      if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === "dist") {
        continue;
      }
      const full = join(current, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (SOURCE_EXT.test(entry.name)) files.push(full);
    }
  };
  walk(dir);
  return files.map((file) => readFileSync(file, "utf8")).join("\n");
}

/** Every dependency problem under `root`, one line each. */
export function checkDeps(root) {
  const errors = [];
  for (const id of readdirSync(join(root, "packages"))) {
    const path = join(root, "packages", id, "package.json");
    if (!existsSync(path)) continue;
    const manifest = readJson(path);
    const allow = ALLOW[id];
    if (!allow) {
      errors.push(
        `packages/${id}: no allowlist entry; add one in scripts/check-deps.mjs (needs a plan change)`,
      );
      continue;
    }
    for (const field of FIELDS) {
      for (const name of Object.keys(manifest[field] ?? {})) {
        const denied = DENY.find((rule) => rule.test(name, id, field));
        if (denied) {
          errors.push(`packages/${id} ${field}.${name}: ${denied.reason}`);
        } else if (!allow[field].includes(name)) {
          errors.push(`packages/${id} ${field}.${name}: not on the allowlist (plan 02 §2.8)`);
        }
      }
    }
  }

  // G1 manifest rules (plan 08-1 Step 1): the engine is a peer, never a
  // dependency; a package that bundles Core declares it; a picker never does.
  for (const id of readdirSync(join(root, "packages"))) {
    const path = join(root, "packages", id, "package.json");
    if (!existsSync(path)) continue;
    const manifest = readJson(path);
    const where = `packages/${id}`;
    for (const field of ["dependencies", "optionalDependencies"]) {
      if (manifest[field]?.[ENGINE] !== undefined) {
        errors.push(
          `${where} ${field}.${ENGINE}: the engine is a peer only; it is never installed as a dependency (spec §2.2)`,
        );
      }
    }
    const peer = manifest.peerDependencies?.[ENGINE];
    // Any package whose own src imports `/internal` directly must pin the exact beta (X23).
    // Otherwise published packages (core, adapters, pickers) declare the caret engine peer
    // (`^1.0.0-beta.3`, Decision 4 Option A pass-through).
    const ownSources = sourceText(join(root, "packages", id, "src"));
    const importsInternal = INTERNAL_IMPORT.test(ownSources);
    const isPicker = id.startsWith("picker-");
    const needsEnginePeer =
      manifest.private !== true &&
      (id === "core" || ADAPTERS.includes(id) || isPicker || importsInternal);
    const expectedPeer = importsInternal ? INTERNAL_PEER : ENGINE_PEER;
    if (needsEnginePeer && peer === undefined) {
      errors.push(
        isPicker
          ? `${where} peerDependencies.${ENGINE}: a picker imports the engine, so it declares the peer (08-4)`
          : `${where} peerDependencies.${ENGINE}: must declare the engine peer`,
      );
    }
    if (needsEnginePeer && peer !== undefined && peer !== expectedPeer) {
      errors.push(
        `${where} peerDependencies.${ENGINE}: "${peer}" is not "${expectedPeer}" (${importsInternal ? "X23, imports /internal" : "Decision 4 Option A pass-through"})`,
      );
    }
    if (ADAPTERS.includes(id) && manifest.peerDependencies?.[CORE] === undefined) {
      errors.push(`${where} peerDependencies.${CORE}: an adapter must declare ${CORE} as a peer`);
    }
  }

  for (const path of findManifests(root)) {
    const manifest = readJson(path);
    const where = relative(root, path);
    for (const field of FIELDS) {
      for (const [name, spec] of Object.entries(manifest[field] ?? {})) {
        if (typeof spec !== "string") continue;
        const match = spec.match(PATH_PROTOCOL);
        if (!match) continue;
        // The unpublished engine is linked during development (engine D23).
        if (name === ENGINE && field === "devDependencies") continue;
        // X36: no component repo link, including an example app.

        const target = resolve(dirname(path), match[2]);
        if (target !== root && !target.startsWith(root + sep)) {
          errors.push(
            `${where} ${field}.${name}: "${spec}" points outside the repository; install it from the npm registry`,
          );
        }
      }
    }
  }
  return errors;
}

if (isMain(import.meta.url)) {
  const errors = checkDeps(root);
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exit(1);
  }
  console.log("Dependency check passed.");
}
