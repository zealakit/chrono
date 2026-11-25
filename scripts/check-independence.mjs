#!/usr/bin/env node
/**
 * Independence path scan (plan 02 §2.8, guarantee I3): no committed file
 * outside `plans/` may reference a sibling repository by path, for example
 * `../overlay`, `../disclosure` or `../zealakit`. Code reused from a sibling
 * is copied into Chrono, never linked.
 */
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SIBLING_PATH = /(?:\.\.\/)+(?:overlay|disclosure|zealakit)\b/;
const SELF = "scripts/check-independence.mjs";
/**
 * X3: an example app may link the local Overlay pilot during development. The
 * link is a devDependency in `examples/<app>/package.json`; the lockfile records
 * the same spec. Nothing else may name a sibling repository by path.
 */
const X3_FILE =
  /^(?:examples\/[^/]+\/package\.json|pnpm-lock\.yaml|scripts\/tests\/check-deps\.test\.mjs)$/;
const X3_LINK = /link:(?:\.\.\/)+overlay\/packages\/(?:vanilla|react|vue|svelte)\b/;

/** Whether one committed line violates guarantee I3 (X3 links excepted). */
export function isSiblingReference(file, line) {
  return SIBLING_PATH.test(line) && !(X3_FILE.test(file) && X3_LINK.test(line));
}

const listing = spawnSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], {
  cwd: root,
  encoding: "utf8",
});
if (listing.status !== 0) {
  console.error(`git ls-files failed: ${listing.stderr}`);
  process.exit(1);
}

const errors = [];
const invoked = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (!invoked) {
  // Imported by its test: export the predicate only.
} else {
  for (const file of listing.stdout.split("\n").filter(Boolean)) {
    if (file.startsWith("plans/") || file.startsWith("scripts/tests/") || file === SELF) continue;
    let text;
    try {
      text = readFileSync(join(root, file), "utf8");
    } catch {
      continue; // deleted in the working tree, or a symlink to a directory
    }
    text.split("\n").forEach((line, index) => {
      if (isSiblingReference(file, line)) {
        errors.push(`${file}:${index + 1}: ${line.trim()}`);
      }
    });
  }
}
if (errors.length > 0) {
  console.error(
    `Committed files must not reference sibling repositories by path:\n${errors.join("\n")}`,
  );
  process.exit(1);
}
console.log("Independence check passed.");
