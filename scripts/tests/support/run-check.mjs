/**
 * Run one of the repo guards the way `pnpm check` runs it — `node scripts/<guard>.mjs`
 * — against a throwaway copy of the repository, optionally through a symlinked
 * path. Used to prove that the guards do not silently pass when `process.argv[1]`
 * is a symlink (pnpm links and `bin` shims do that).
 */
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const chronoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");

/**
 * @param script A file name in `scripts/`, for example `check-deps.mjs`.
 * @param files Fixture files under the throwaway repository root.
 * @param options.viaSymlink Run the script through `<tmp>/link/scripts/<script>`.
 * @param options.nodeModules Link the real `node_modules` so esbuild resolves.
 */
export function runCheck(script, files, { viaSymlink = false, nodeModules = false } = {}) {
  const base = mkdtempSync(join(tmpdir(), "chrono-check-"));
  try {
    const repo = join(base, "repo");
    mkdirSync(join(repo, "scripts", "lib"), { recursive: true });
    copyFileSync(join(chronoRoot, "scripts", script), join(repo, "scripts", script));
    copyFileSync(
      join(chronoRoot, "scripts", "lib", "is-main.mjs"),
      join(repo, "scripts", "lib", "is-main.mjs"),
    );
    copyFileSync(
      join(chronoRoot, "scripts", "lib", "size-budget.mjs"),
      join(repo, "scripts", "lib", "size-budget.mjs"),
    );
    for (const [file, text] of Object.entries(files)) {
      const target = join(repo, file);
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text);
    }
    if (nodeModules) {
      symlinkSync(join(chronoRoot, "node_modules"), join(repo, "node_modules"), "dir");
    }
    symlinkSync(repo, join(base, "link"));
    const entry = join(viaSymlink ? join(base, "link") : repo, "scripts", script);
    return spawnSync(process.execPath, [entry], { cwd: repo, encoding: "utf8" });
  } finally {
    rmSync(base, { recursive: true, force: true });
  }
}
