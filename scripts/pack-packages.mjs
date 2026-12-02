import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { mkdir, readdir, rm } from "node:fs/promises";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "artifacts");
const packages = [
  "@zealakit/chrono",
  "@zealakit/chrono-vanilla",
  "@zealakit/chrono-react",
  "@zealakit/chrono-vue",
  "@zealakit/chrono-svelte",
  "@zealakit/chrono-picker-vanilla",
  "@zealakit/chrono-picker-react",
  "@zealakit/chrono-picker-vue",
  "@zealakit/chrono-picker-svelte",
];

function run(command, args, cwd) {
  const result = spawnSync(command, args, { cwd, encoding: "utf8" });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    throw new Error(
      `${command} ${args.join(" ")} failed (${result.status}): ${(result.stderr || result.stdout || "").trim()}`,
    );
  }
  return result.stdout.trim();
}

function stripDevDependencies(tarball) {
  const outDir = dirname(tarball);
  const staging = mkdtempSync(join(outDir, ".strip-dev-"));
  try {
    run("tar", ["-xzf", tarball, "-C", staging], root);
    const packageRoot = join(staging, "package");
    const manifestPath = join(packageRoot, "package.json");
    const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
    delete manifest.devDependencies;
    writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    rmSync(tarball);
    const packedName = run(
      "npm",
      ["pack", packageRoot, "--ignore-scripts", "--pack-destination", outDir],
      root,
    )
      .split("\n")
      .pop();
    if (packedName !== basename(tarball)) {
      throw new Error(
        `Repacked tarball name changed: expected ${basename(tarball)}, got ${packedName}.`,
      );
    }
    return tarball;
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const name of packages) {
  const result = spawnSync("pnpm", ["--filter", name, "pack", "--pack-destination", output], {
    cwd: root,
    stdio: "inherit",
  });
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

const tarballs = (await readdir(output)).filter((file) => file.endsWith(".tgz"));

for (const file of tarballs) {
  stripDevDependencies(join(output, file));
  console.log(`stripped devDependencies from ${file}`);
}

const withCss = [];
const withVendorCore = [];
const withUnresolvedDeps = [];
const UNRESOLVED_PROTOCOLS = /^(?:workspace:|link:|file:)/;

for (const file of tarballs) {
  const tarball = join(output, file);
  const listing = spawnSync("tar", ["-tzf", tarball], { encoding: "utf8" });
  if (listing.status !== 0) {
    console.error(`could not list ${file}: ${listing.stderr}`);
    process.exit(1);
  }
  for (const entry of listing.stdout.split("\n")) {
    if (entry.endsWith(".css")) {
      withCss.push(`${file}: ${entry}`);
    }
    if (entry.includes("dist/vendor/core")) {
      withVendorCore.push(`${file}: ${entry}`);
    }
  }
  const manifest = JSON.parse(run("tar", ["-xOzf", tarball, "package/package.json"], root));
  for (const field of ["dependencies", "peerDependencies", "optionalDependencies"]) {
    for (const [dep, spec] of Object.entries(manifest[field] ?? {})) {
      if (typeof spec === "string" && UNRESOLVED_PROTOCOLS.test(spec)) {
        withUnresolvedDeps.push(`${file}: ${field}.${dep} = "${spec}"`);
      }
    }
  }
}

if (withCss.length > 0) {
  console.error(`Tarballs must not contain CSS:\n${withCss.join("\n")}`);
  process.exit(1);
}
if (withVendorCore.length > 0) {
  console.error(`Tarballs must not contain dist/vendor/core:\n${withVendorCore.join("\n")}`);
  process.exit(1);
}
if (withUnresolvedDeps.length > 0) {
  console.error(
    `Tarballs must not contain workspace:/link:/file: specifiers:\n${withUnresolvedDeps.join("\n")}`,
  );
  process.exit(1);
}
