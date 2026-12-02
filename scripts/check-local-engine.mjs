#!/usr/bin/env node
/**
 * NS2 / D23 / X3: no published Chrono package may ship a local engine (or
 * Overlay) link. The only allowed local links are the Overlay pilot in the four
 * picker packages' **devDependencies** and the example apps (X3); the engine is
 * never a Chrono dependency or peer — it stays a peer of the adapters/Overlay.
 */
import { readFileSync, readdirSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { isMain } from "./lib/is-main.mjs";

const LOCAL = /^(?:link:|file:)/;
const ENGINE = "@zealakit/ui-engine";

export function checkLocalEngine(rootDir) {
  const failures = [];
  const packagesDir = path.join(rootDir, "packages");
  for (const name of readdirSync(packagesDir)) {
    const manifestPath = path.join(packagesDir, name, "package.json");
    if (!existsSync(manifestPath)) continue;
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    const where = path.relative(rootDir, manifestPath);
    for (const field of ["dependencies", "peerDependencies", "devDependencies"]) {
      for (const [dependency, spec] of Object.entries(manifest[field] ?? {})) {
        if (typeof spec !== "string" || !LOCAL.test(spec)) continue;
        const overlay = /^@zealakit\/overlay-(\w+)$/.exec(dependency);
        const picker = /^picker-(\w+)$/.exec(name);
        const allowedOverlay =
          field === "devDependencies" &&
          overlay !== null &&
          picker !== null &&
          overlay[1] === picker[1];
        if (dependency === ENGINE) {
          // D23: the unpublished engine is linked in devDependencies on purpose.
          if (field !== "devDependencies") {
            failures.push(
              `${where}: ${field}.${dependency} is "${spec}" (the engine must stay an npm peer)`,
            );
          }
        } else if (!allowedOverlay) {
          failures.push(`${where}: ${field}.${dependency} is "${spec}"`);
        }
      }
    }
  }
  const lockfilePath = path.join(rootDir, "pnpm-lock.yaml");
  if (existsSync(lockfilePath)) {
    const lines = readFileSync(lockfilePath, "utf8").split("\n");
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      if (/['"]?@zealakit\/ui-engine['"]?\s*:/.test(line)) {
        const block = lines.slice(i + 1, i + 4).join("\n");
        const match = block.match(/(?:specifier|version):\s*([^\s]+)/);
        if (match && LOCAL.test(match[1])) {
          failures.push(`pnpm-lock.yaml:${i + 1}: ${ENGINE} has local link "${match[1]}"`);
        }
      }
    }
  }
  return failures;
}

if (isMain(import.meta.url)) {
  const rootDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
  const failures = checkLocalEngine(rootDir);
  if (failures.length > 0) {
    for (const failure of failures) console.error(failure);
    console.error(
      "\ncheck-local-engine: a package would ship a local engine/Overlay link. X3 allows the Overlay pilot only in a picker's devDependencies.",
    );
    process.exit(1);
  }
  console.log("check-local-engine: no local engine or Overlay link in published packages.");
}
