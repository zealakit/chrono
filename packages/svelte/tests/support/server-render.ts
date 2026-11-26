import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const packageRoot = fileURLToPath(new URL("../..", import.meta.url));
const loader = pathToFileURL(join(packageRoot, "tests", "svelte-ssr-loader.ts")).href;

/** Render a fixture on the server in a plain Node process (no DOM), with `.svelte` compiled for the server. */
export function renderOnServer(source: string, props: object): string {
  const directory = mkdtempSync(join(packageRoot, "tests", "ssr-"));
  try {
    const runner = join(directory, "run.mjs");
    writeFileSync(
      runner,
      `
      import { writeFileSync } from "node:fs";
      import { pathToFileURL } from "node:url";
      import { join } from "node:path";
      import { compile } from "svelte/compiler";
      import { render } from "svelte/server";
      const compiled = compile(${JSON.stringify(source)}, { generate: "server", filename: "fixture.svelte" });
      const file = join(${JSON.stringify(directory)}, "fixture.mjs");
      writeFileSync(file, compiled.js.code);
      const module = await import(pathToFileURL(file).href);
      console.log(JSON.stringify(render(module.default, { props: { initial: ${JSON.stringify(props)} } }).body));
    `,
    );
    const result = spawnSync(process.execPath, ["--import", loader, runner], {
      encoding: "utf8",
      cwd: packageRoot,
    });
    assert.equal(result.status, 0, result.stderr);
    return JSON.parse(result.stdout.trim().split("\n").pop() as string) as string;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

export const clean = (html: string) =>
  html
    .replace(/<!--.*?-->/g, "")
    .replace(/=""/g, "")
    .replace(/>\s+</g, "><")
    .trim();
