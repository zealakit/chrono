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

const CORE = "@zealakit/chrono-core";
/** Peer/dev only while the engine is unpublished (engine D23). */
const ENGINE = "@zealakit/ui-engine";
const ENGINE_PEER = "^1.0.0-beta.1";
/** X23: a package whose built output imports `/internal` pins the exact beta. */
const INTERNAL_PEER = "1.0.0-beta.1";
/** Published packages that bundle Core, which imports the engine (G1, spec §2.2). */
const BUNDLES_ENGINE = ["vanilla", "react", "vue", "svelte"];
const TEST_TOOLING = ["happy-dom"];

/** Picker packages (plan 14 §4): no dependencies; the Chrono adapter and Overlay are peers. */
function picker(framework, peers, devTooling) {
  const pair = [`@zealakit/chrono-${framework}`, `@zealakit/overlay-${framework}`];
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
    peerDependencies: [],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, ENGINE],
  },
  vanilla: {
    dependencies: [CORE],
    peerDependencies: [ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, ENGINE],
  },
  react: {
    dependencies: [CORE],
    peerDependencies: ["react", "react-dom", ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [
      ...TEST_TOOLING,
      "@testing-library/react",
      "@types/react",
      "@types/react-dom",
      "react",
      "react-dom",
      ENGINE,
    ],
  },
  vue: {
    dependencies: [CORE],
    peerDependencies: ["vue", ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, "@vue/test-utils", "vue", ENGINE],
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
    dependencies: [CORE],
    peerDependencies: ["svelte", ENGINE],
    optionalDependencies: [],
    peerDependenciesMeta: [],
    devDependencies: [...TEST_TOOLING, "@sveltejs/package", "svelte", "svelte-check", ENGINE],
  },
};

const DENY = [
  {
    test: (name, id, field) =>
      name.startsWith("@zealakit/overlay") &&
      !(id.startsWith("picker-") && (field === "peerDependencies" || field === "devDependencies")),
    reason:
      "core and the four adapters never depend on Overlay; a picker may list it only as a peer or devDependency (plan 14 P5)",
  },
  {
    test: (name, id) =>
      name.startsWith("@zealakit/") &&
      name !== ENGINE &&
      !name.startsWith("@zealakit/chrono-") &&
      !(id.startsWith("picker-") && name === `@zealakit/overlay-${id.slice(7)}`),
    reason: "no other Zealakit package may be a dependency",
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
    // A published adapter vendors Core into its tarball, so it imports whatever
    // Core imports, including `/internal` (follow bundled imports, not only the
    // package's own src). X23 then requires the pinned minor.
    const ownSources = sourceText(join(root, "packages", id, "src"));
    const bundledSources =
      manifest.dependencies?.[CORE] !== undefined
        ? sourceText(join(root, "packages", "core", "src"))
        : "";
    const importsInternal = `${ownSources}\n${bundledSources}`.includes(`${ENGINE}/internal`);
    const bundlesEngine =
      manifest.private !== true && (BUNDLES_ENGINE.includes(id) || importsInternal);
    const expectedPeer = importsInternal ? INTERNAL_PEER : ENGINE_PEER;
    if (bundlesEngine && peer === undefined) {
      errors.push(
        `${where} peerDependencies.${ENGINE}: a package that bundles Core must declare the engine peer`,
      );
    }
    if (bundlesEngine && peer !== undefined && peer !== expectedPeer) {
      errors.push(
        `${where} peerDependencies.${ENGINE}: "${peer}" is not "${expectedPeer}" (X23${importsInternal ? ", imports /internal through bundled Core" : ""})`,
      );
    }
    if (id.startsWith("picker-") && peer !== undefined) {
      errors.push(
        `${where} peerDependencies.${ENGINE}: a picker does not import the engine; only overlay declares it`,
      );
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
        // X3: an example app or the matching picker package may link the local
        // Overlay pilot instead of npm overlay-*.
        const overlayPilot = /^@zealakit\/overlay-(\w+)$/.exec(name);
        const pickerId = /^packages\/(picker-(\w+))\/package\.json$/.exec(where);
        const isPickerFor = pickerId !== null && pickerId[2] === overlayPilot?.[1];
        if (
          overlayPilot &&
          field === "devDependencies" &&
          (where.startsWith("examples") || isPickerFor) &&
          resolve(dirname(path), match[2]) ===
            resolve(root, "..", "overlay", "packages", overlayPilot[1])
        ) {
          continue;
        }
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
