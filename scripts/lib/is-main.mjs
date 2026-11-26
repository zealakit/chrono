/**
 * Whether a module is the process entry point.
 *
 * `import.meta.url` is the **real** path of the file, but `process.argv[1]` is
 * the path the shell was given, which can be a symlink (pnpm links, `bin`
 * shims, a checkout reached through a symlink). Comparing them as strings makes
 * every guard print nothing and exit 0 when it is started that way; comparing
 * the real paths keeps the guard running.
 */
import { realpathSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * @param moduleUrl The calling module's `import.meta.url`.
 * @returns `true` when this module is the script Node was asked to run.
 */
export function isMain(moduleUrl) {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return realpathSync(entry) === realpathSync(fileURLToPath(moduleUrl));
  } catch {
    return false;
  }
}
