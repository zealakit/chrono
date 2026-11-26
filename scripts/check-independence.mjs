#!/usr/bin/env node
/**
 * Independence path scan (plan 02 §2.8, guarantee I3): no committed file
 * outside `plans/` may reference a sibling repository by path, for example
 * the folder of another component repository or `../zealakit`. Code reused from a sibling
 * is copied into Chrono, never linked.
 */
import { spawnSync } from "node:child_process";
import { readFileSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SIBLING_PATH = /(?:\.\.\/)+(?:overlay|disclosure|zealakit)\b/;
const SELF = "scripts/check-independence.mjs";
/**
 * X3: an example app or the matching picker package may link the local Overlay
 * pilot during development. The link is a devDependency in
 * `examples/<app>/package.json` or `packages/picker-<fw>/package.json`; the
 * lockfile records the same spec. Nothing else may name a sibling repository by
 * path.
 */
const X3_FILE =
  /^(?:examples\/[^/]+\/package\.json|packages\/picker-(?:vanilla|react|vue|svelte)\/package\.json|pnpm-lock\.yaml)$/;
const X3_LINK = /link:(?:\.\.\/)+overlay\/packages\/(?:vanilla|react|vue|svelte)\b/g;
/** A picker may only link its own framework's Overlay package. */
const PICKER_FILE = /^packages\/picker-(vanilla|react|vue|svelte)\/package\.json$/;

/** Whether one committed line violates guarantee I3 (X3 links excepted). */
export function isSiblingReference(file, line) {
  if (!X3_FILE.test(file)) return SIBLING_PATH.test(line);
  const picker = PICKER_FILE.exec(file);
  const link = picker
    ? new RegExp(`link:(?:\\.\\.\\/)+overlay\\/packages\\/${picker[1]}\\b`, "g")
    : X3_LINK;
  // Only the link itself is excepted: anything else on the same line still counts.
  return SIBLING_PATH.test(line.replace(link, ""));
}

function main() {
  const listing = spawnSync("git", ["ls-files", "--cached", "--others", "--exclude-standard"], {
    cwd: root,
    encoding: "utf8",
  });
  if (listing.status !== 0) {
    console.error(`git ls-files failed: ${listing.stderr}`);
    process.exit(1);
  }

  const errors = [];
  for (const file of listing.stdout.split("\n").filter(Boolean)) {
    if (file.startsWith("plans/") || file === SELF) continue;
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
  if (errors.length > 0) {
    console.error(
      `Committed files must not reference sibling repositories by path:\n${errors.join("\n")}`,
    );
    process.exit(1);
  }
  console.log("Independence check passed.");
}

// Compare real paths: Node resolves `import.meta.url` through symlinks but not `argv[1]`.
if (
  process.argv[1] &&
  realpathSync(process.argv[1]) === realpathSync(fileURLToPath(import.meta.url))
) {
  main();
}
