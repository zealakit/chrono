/**
 * Manual npm publish for Zealakit Chrono packages.
 *
 *   pnpm npm:publish:check
 *   pnpm npm:publish:core
 *   pnpm npm:publish:vanilla | npm:publish:react | npm:publish:vue | npm:publish:svelte
 *   pnpm npm:publish:picker-vanilla | npm:publish:picker-react | npm:publish:picker-vue | npm:publish:picker-svelte
 *   pnpm npm:publish:all
 *
 * Every public package (Core, the four framework adapters, and the four pickers)
 * is validated, built, typechecked, tested, packed, and inspected before any upload.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { publishTagsFor } from "./lib/semver.mjs";

const PROJECT_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ARTIFACT_DIR = path.join(PROJECT_ROOT, "artifacts", "npm-publish");
const CORE_NAME = "@zealakit/chrono";

type AdapterId = "vanilla" | "react" | "vue" | "svelte";
type PickerId = `picker-${AdapterId}`;
type PackageId = "core" | AdapterId | PickerId;
type Command = "check" | PackageId | "all";
type DependencyField =
  | "dependencies"
  | "devDependencies"
  | "peerDependencies"
  | "optionalDependencies";

type PackageJson = {
  name?: string;
  version?: string;
  private?: boolean;
  files?: string[];
  main?: string;
  module?: string;
  types?: string;
  exports?: unknown;
  license?: string;
  engines?: {
    node?: string;
  };
  repository?: {
    type?: string;
    url?: string;
    directory?: string;
  };
  homepage?: string;
  bugs?: {
    url?: string;
  };
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
  publishConfig?: {
    access?: string;
  };
  scripts?: Record<string, string>;
};

type PackageMeta = {
  id: PackageId;
  label: string;
  dirName: string;
  expectedName: string;
};

type PackageConfig = PackageMeta & {
  packageDir: string;
  packageJsonPath: string;
  manifest: PackageJson;
};

const PACKAGES: readonly PackageMeta[] = [
  {
    id: "core",
    label: "Core",
    dirName: "core",
    expectedName: CORE_NAME,
  },
  {
    id: "vanilla",
    label: "Vanilla",
    dirName: "vanilla",
    expectedName: "@zealakit/chrono-vanilla",
  },
  {
    id: "react",
    label: "React",
    dirName: "react",
    expectedName: "@zealakit/chrono-react",
  },
  {
    id: "vue",
    label: "Vue",
    dirName: "vue",
    expectedName: "@zealakit/chrono-vue",
  },
  {
    id: "svelte",
    label: "Svelte",
    dirName: "svelte",
    expectedName: "@zealakit/chrono-svelte",
  },
  {
    id: "picker-vanilla",
    label: "Picker Vanilla",
    dirName: "picker-vanilla",
    expectedName: "@zealakit/chrono-picker-vanilla",
  },
  {
    id: "picker-react",
    label: "Picker React",
    dirName: "picker-react",
    expectedName: "@zealakit/chrono-picker-react",
  },
  {
    id: "picker-vue",
    label: "Picker Vue",
    dirName: "picker-vue",
    expectedName: "@zealakit/chrono-picker-vue",
  },
  {
    id: "picker-svelte",
    label: "Picker Svelte",
    dirName: "picker-svelte",
    expectedName: "@zealakit/chrono-picker-svelte",
  },
];

const VERSION_RE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/;
const FRAMEWORK_PEERS: Partial<Record<PackageId, readonly string[]>> = {
  react: ["react", "react-dom"],
  vue: ["vue"],
  svelte: ["svelte"],
  "picker-react": ["react", "react-dom"],
  "picker-vue": ["vue"],
  "picker-svelte": ["svelte"],
};
const DEPENDENCY_FIELDS: readonly DependencyField[] = [
  "dependencies",
  "devDependencies",
  "peerDependencies",
  "optionalDependencies",
];
const REQUIRED_SCRIPTS = ["build", "typecheck", "test"] as const;
const REQUIRED_TARBALL_ENTRIES = [
  "package/package.json",
  "package/README.md",
  "package/LICENSE",
  "package/dist/index.js",
  "package/dist/index.d.ts",
] as const;
const FORBIDDEN_TARBALL_PATTERNS: readonly RegExp[] = [
  /\/src\//,
  /\/tests\//,
  /\.map$/,
  /(^|\/)node_modules\//,
  /(^|\/)\.npmrc$/,
  /(^|\/)\.env(?:\.|$)/,
  /(^|\/)pnpm-lock\.yaml$/,
  /(^|\/)\.tsbuildinfo$/,
];

function printHelp(): void {
  console.log(`Usage:
  pnpm npm:publish:check
  pnpm npm:publish:core
  pnpm npm:publish:vanilla | npm:publish:react | npm:publish:vue | npm:publish:svelte
  pnpm npm:publish:picker-vanilla | npm:publish:picker-react | npm:publish:picker-vue | npm:publish:picker-svelte
  pnpm npm:publish:all

Or:
  node --strip-types scripts/npm-publish.ts <check|core|vanilla|react|vue|svelte|picker-vanilla|picker-react|picker-vue|picker-svelte|all>

check           Validate, build, test, pack, and inspect all nine packages (no publish, no login needed)
core            Validate, build, test, and publish @zealakit/chrono
vanilla/react/vue/svelte          Publish the matching framework adapter
picker-{vanilla,react,vue,svelte} Publish the matching picker package
all             Preflight all nine packages, then publish in topological order (core -> adapters -> pickers)

Publishing needs "npm login" (or an npm token in .npmrc) and explicit intent.
`);
}

function fail(message: string): never {
  throw new Error(message);
}

function parseCommand(argv: string[]): Command {
  const command = argv[0];
  if (command === "check" || command === "all" || PACKAGES.some((pkg) => pkg.id === command)) {
    return command as Command;
  }
  printHelp();
  fail(
    command
      ? `Unknown command "${command}".`
      : "Missing command. Pass check, a package id, or all.",
  );
}

function readJson(filePath: string): PackageJson {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as PackageJson;
  } catch (error) {
    fail(`Failed to read ${filePath}: ${error instanceof Error ? error.message : String(error)}`);
  }
}

function getPackageConfig(id: PackageId): PackageConfig {
  const meta = PACKAGES.find((item) => item.id === id);
  if (!meta) {
    fail(`Unknown package id "${id}".`);
  }

  const packageDir = path.join(PROJECT_ROOT, "packages", meta.dirName);
  const packageJsonPath = path.join(packageDir, "package.json");

  if (!fs.existsSync(packageDir)) {
    fail(`Package directory not found: ${packageDir}`);
  }
  if (!fs.existsSync(packageJsonPath)) {
    fail(`package.json not found: ${packageJsonPath}`);
  }

  return {
    ...meta,
    packageDir,
    packageJsonPath,
    manifest: readJson(packageJsonPath),
  };
}

function expectedWorkspacePeer(id: PackageId): string | null {
  if (id === "core") return null;
  if (id.startsWith("picker-")) {
    return `@zealakit/chrono-${id.slice("picker-".length)}`;
  }
  return CORE_NAME;
}

function validateWorkspaceDependencies(pkg: PackageConfig): void {
  const { manifest, label, id } = pkg;
  const expectedPeer = expectedWorkspacePeer(id);

  for (const field of DEPENDENCY_FIELDS) {
    for (const [name, range] of Object.entries(manifest[field] ?? {})) {
      if (!range.startsWith("workspace:")) {
        continue;
      }
      const allowedField = field === "peerDependencies" || field === "devDependencies";
      if (!expectedPeer || !allowedField || name !== expectedPeer || range !== "workspace:^") {
        fail(
          `${label} ${field}.${name} uses "${range}". Only ${expectedPeer ?? "(none)"}: "workspace:^" is allowed in peerDependencies/devDependencies; pnpm rewrites it at pack time.`,
        );
      }
    }
  }

  if (expectedPeer && manifest.peerDependencies?.[expectedPeer] !== "workspace:^") {
    fail(
      `${label} must declare "${expectedPeer}": "workspace:^" in peerDependencies so the published range matches the release version (found "${manifest.peerDependencies?.[expectedPeer] ?? "(missing)"}").`,
    );
  }
}

function validatePackage(pkg: PackageConfig): void {
  const { manifest, expectedName, label, packageDir, packageJsonPath } = pkg;

  if (manifest.private === true) {
    fail(`${label} package is marked private and cannot be published.`);
  }

  if (Object.keys(manifest.dependencies ?? {}).length > 0) {
    fail(`${label} package must have zero runtime dependencies ("dependencies": {}).`);
  }

  if (manifest.name !== expectedName) {
    fail(
      `${label} package name mismatch in ${packageJsonPath}: expected "${expectedName}", found "${manifest.name ?? "(missing)"}".`,
    );
  }

  if (!manifest.version || !VERSION_RE.test(manifest.version)) {
    fail(`${label} package has an invalid version: "${manifest.version ?? "(missing)"}".`);
  }

  if (!manifest.files || manifest.files.length === 0) {
    fail(`${label} package is missing a non-empty "files" field.`);
  }

  if (!manifest.exports) {
    fail(`${label} package is missing "exports".`);
  }

  if (manifest.publishConfig?.access !== "public") {
    fail(
      `${label} package must set publishConfig.access to "public" (found "${manifest.publishConfig?.access ?? "(missing)"}").`,
    );
  }

  if (!manifest.license) {
    fail(`${label} package is missing "license".`);
  }

  if (!manifest.repository?.url) {
    fail(`${label} package is missing "repository.url".`);
  }

  if (!manifest.engines?.node) {
    fail(`${label} package is missing "engines.node".`);
  }

  if (!fs.existsSync(path.join(packageDir, "README.md"))) {
    fail(`${label} package is missing README.md (it is listed in "files").`);
  }

  if (!fs.existsSync(path.join(packageDir, "LICENSE"))) {
    fail(`${label} package is missing LICENSE (it is listed in "files").`);
  }

  const scripts = manifest.scripts ?? {};
  for (const scriptName of REQUIRED_SCRIPTS) {
    if (!scripts[scriptName]) {
      fail(`${label} package is missing script "${scriptName}".`);
    }
  }

  const expectedPeers = FRAMEWORK_PEERS[pkg.id];
  if (expectedPeers) {
    const peers = manifest.peerDependencies ?? {};
    for (const peer of expectedPeers) {
      if (!peers[peer]) {
        fail(`${label} package is missing framework peer "${peer}".`);
      }
    }
  }

  validateWorkspaceDependencies(pkg);
}

function validateRelease(pkgs: PackageConfig[]): void {
  for (const pkg of pkgs) {
    validatePackage(pkg);
  }

  const versions = new Set(pkgs.map((pkg) => pkg.manifest.version));
  if (versions.size !== 1) {
    fail(
      `All nine packages must share one release version. Found: ${pkgs
        .map((pkg) => `${pkg.manifest.name}@${pkg.manifest.version ?? "(missing)"}`)
        .join(", ")}.`,
    );
  }
}

function runCaptured(
  command: string,
  args: string[],
  cwd: string,
): { status: number | null; stdout: string; stderr: string } {
  const result = spawnSync(command, args, {
    cwd,
    encoding: "utf8",
    shell: false,
  });

  if (result.error) {
    fail(`Failed to run ${command} ${args.join(" ")}: ${result.error.message}`);
  }

  return {
    status: result.status,
    stdout: (result.stdout ?? "").trim(),
    stderr: (result.stderr ?? "").trim(),
  };
}

function runInherited(command: string, args: string[], cwd: string): void {
  const result = spawnSync(command, args, {
    cwd,
    stdio: "inherit",
    shell: false,
  });

  if (result.error) {
    fail(`Failed to run ${command} ${args.join(" ")}: ${result.error.message}`);
  }

  if (result.status !== 0) {
    fail(`Command failed (${result.status}): ${command} ${args.join(" ")}`);
  }
}

function checkNpmAuthentication(): string {
  const result = runCaptured("npm", ["whoami"], PROJECT_ROOT);
  if (result.status !== 0 || !result.stdout) {
    const detail = result.stderr || result.stdout || "unknown error";
    fail(`npm is not authenticated. Run \`npm login\` first.\nDetails: ${detail}`);
  }
  return result.stdout;
}

function isNpmNotFound(stderr: string, stdout: string): boolean {
  const text = `${stderr}\n${stdout}`;
  return (
    /\bE404\b/.test(text) ||
    /404 Not Found/i.test(text) ||
    /code E404/i.test(text) ||
    /version not found/i.test(text)
  );
}

function versionExists(name: string, version: string): boolean {
  const result = runCaptured("npm", ["view", `${name}@${version}`, "version"], PROJECT_ROOT);

  if (result.status === 0) {
    return result.stdout.trim().length > 0;
  }

  if (isNpmNotFound(result.stderr, result.stdout)) {
    return false;
  }

  const detail = result.stderr || result.stdout || `exit ${result.status}`;
  fail(`Could not verify whether ${name}@${version} exists on npm.\nDetails: ${detail}`);
}

function assertVersionNotPublished(pkg: PackageConfig): void {
  const name = pkg.manifest.name as string;
  const version = pkg.manifest.version as string;

  if (versionExists(name, version)) {
    fail(
      `${name}@${version} already exists on npm. Bump the version in ${pkg.packageJsonPath} before publishing.`,
    );
  }
}

function checkVersionAvailability(
  targets: PackageConfig[],
  allPackages: PackageConfig[],
  mode: "check" | "all" | "single",
): void {
  const version = targets[0].manifest.version as string;

  for (const pkg of targets) {
    assertVersionNotPublished(pkg);
  }

  if (mode !== "single") {
    return;
  }

  const target = targets[0];
  for (const pkg of allPackages) {
    if (pkg.id === target.id) {
      continue;
    }
    const name = pkg.manifest.name as string;
    if (!versionExists(name, version)) {
      console.log(
        `  warning: ${name}@${version} is not on npm. This publish leaves the set out of sync; use \`pnpm npm:publish:all\` to publish the remaining packages.`,
      );
    }
  }
}

function assertBuiltEntryPoints(pkg: PackageConfig): void {
  if (!fs.existsSync(path.join(pkg.packageDir, "dist", "index.js"))) {
    fail(`${pkg.label} build is missing required entry "dist/index.js".`);
  }
  if (!fs.existsSync(path.join(pkg.packageDir, "dist", "index.d.ts"))) {
    fail(`${pkg.label} build is missing required entry "dist/index.d.ts".`);
  }
}

function getBuildClosure(target: PackageConfig): PackageConfig[] {
  if (target.id === "core") {
    return [target];
  }
  if (target.id.startsWith("picker-")) {
    const adapterId = target.id.slice("picker-".length) as AdapterId;
    return [getPackageConfig("core"), getPackageConfig(adapterId), target];
  }
  return [getPackageConfig("core"), target];
}

function buildPackages(pkgs: PackageConfig[], fullSet: boolean): void {
  if (fullSet) {
    runInherited("pnpm", ["run", "build"], PROJECT_ROOT);
  } else {
    const target = pkgs[pkgs.length - 1];
    runInherited("pnpm", ["--filter", `${target.expectedName}...`, "run", "build"], PROJECT_ROOT);
  }

  for (const pkg of pkgs) {
    assertBuiltEntryPoints(pkg);
  }
}

function runPackageChecks(pkg: PackageConfig): void {
  runInherited("pnpm", ["run", "typecheck"], pkg.packageDir);
  runInherited("pnpm", ["run", "test"], pkg.packageDir);
}

function resetArtifacts(): void {
  fs.rmSync(ARTIFACT_DIR, { recursive: true, force: true });
  fs.mkdirSync(ARTIFACT_DIR, { recursive: true });
}

function tarballFileName(pkg: PackageConfig): string {
  const name = (pkg.manifest.name as string).replace(/^@/, "").replace("/", "-");
  return `${name}-${pkg.manifest.version as string}.tgz`;
}

function stripDevDependencies(tarball: string): void {
  const outDir = path.dirname(tarball);
  const staging = fs.mkdtempSync(path.join(outDir, ".strip-dev-"));
  try {
    const extract = runCaptured("tar", ["-xzf", tarball, "-C", staging], PROJECT_ROOT);
    if (extract.status !== 0) {
      fail(`Extracting ${path.basename(tarball)} failed: ${extract.stderr || extract.stdout}`);
    }
    const packageRoot = path.join(staging, "package");
    const manifestPath = path.join(packageRoot, "package.json");
    const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8")) as PackageJson;
    delete manifest.devDependencies;
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    fs.rmSync(tarball);
    const result = runCaptured(
      "npm",
      ["pack", packageRoot, "--ignore-scripts", "--pack-destination", outDir],
      PROJECT_ROOT,
    );
    if (result.status !== 0) {
      fail(`Repacking ${path.basename(tarball)} failed: ${result.stderr || result.stdout}`);
    }
    const packedName = result.stdout.split("\n").pop();
    if (packedName !== path.basename(tarball)) {
      fail(
        `Repacked tarball name changed: expected ${path.basename(tarball)}, got ${packedName ?? "(none)"}.`,
      );
    }
  } finally {
    fs.rmSync(staging, { recursive: true, force: true });
  }
}

function packPackage(pkg: PackageConfig): string {
  const tarball = path.join(ARTIFACT_DIR, tarballFileName(pkg));
  runInherited("pnpm", ["pack", "--pack-destination", ARTIFACT_DIR], pkg.packageDir);

  if (!fs.existsSync(tarball)) {
    fail(`${pkg.label} pack did not produce ${tarball}.`);
  }
  stripDevDependencies(tarball);
  return tarball;
}

function readPackedManifest(pkg: PackageConfig, tarball: string): PackageJson {
  const result = runCaptured("tar", ["-xOzf", tarball, "package/package.json"], PROJECT_ROOT);
  if (result.status !== 0 || !result.stdout) {
    fail(
      `Could not read package/package.json from ${path.basename(tarball)}.\nDetails: ${
        result.stderr || result.stdout || `exit ${result.status}`
      }`,
    );
  }
  try {
    return JSON.parse(result.stdout) as PackageJson;
  } catch (error) {
    fail(
      `Packed manifest for ${pkg.label} is not valid JSON: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}

const UNRESOLVED_PROTOCOLS = /^(?:workspace:|link:|file:)/;

function assertNoWorkspaceProtocol(pkg: PackageConfig, packed: PackageJson): void {
  for (const field of DEPENDENCY_FIELDS) {
    for (const [name, range] of Object.entries(packed[field] ?? {})) {
      if (UNRESOLVED_PROTOCOLS.test(range)) {
        fail(
          `${pkg.label} tarball still contains ${field}.${name} = "${range}". pnpm did not rewrite the workspace/local range.`,
        );
      }
    }
  }
}

function assertPackedEntryPoints(pkg: PackageConfig, packed: PackageJson): void {
  for (const field of ["main", "module", "types"] as const) {
    const value = packed[field];
    if (!value?.startsWith("./dist/")) {
      fail(
        `${pkg.label} packed manifest "${field}" must point into ./dist (found "${value ?? "(missing)"}").`,
      );
    }
  }

  if (!packed.exports || typeof packed.exports !== "object") {
    fail(`${pkg.label} packed manifest is missing "exports".`);
  }

  const exportsMap = packed.exports as Record<string, unknown>;
  const rootExport = exportsMap["."];
  if (!rootExport || typeof rootExport !== "object") {
    fail(`${pkg.label} packed manifest is missing the "." export.`);
  }

  for (const [subpath, entry] of Object.entries(exportsMap)) {
    if (subpath === "./package.json") continue;
    if (typeof entry === "string") {
      if (!entry.startsWith("./dist/")) {
        fail(`${pkg.label} packed export "${subpath}" must point into ./dist (found "${entry}").`);
      }
      continue;
    }
    if (!entry || typeof entry !== "object") {
      fail(`${pkg.label} packed export "${subpath}" must be an object or ./dist path.`);
    }
    for (const [condition, target] of Object.entries(entry as Record<string, unknown>)) {
      if (typeof target === "string" && !target.startsWith("./dist/")) {
        fail(
          `${pkg.label} packed export "${subpath}"."${condition}" must point into ./dist (found "${target}").`,
        );
      }
    }
  }
}

function inspectTarball(pkg: PackageConfig, tarball: string): void {
  const listing = runCaptured("tar", ["-tzf", tarball], PROJECT_ROOT);
  if (listing.status !== 0) {
    fail(
      `Could not list ${path.basename(tarball)}.\nDetails: ${
        listing.stderr || listing.stdout || `exit ${listing.status}`
      }`,
    );
  }

  const entries = listing.stdout
    .split("\n")
    .map((entry) => entry.trim().replace(/\/$/, ""))
    .filter(Boolean);

  if (entries.length === 0) {
    fail(`${pkg.label} tarball is empty.`);
  }

  for (const entry of entries) {
    if (!entry.startsWith("package/")) {
      fail(`${pkg.label} tarball entry is outside package/: ${entry}`);
    }
    for (const pattern of FORBIDDEN_TARBALL_PATTERNS) {
      if (pattern.test(entry)) {
        fail(`${pkg.label} tarball contains forbidden file: ${entry}`);
      }
    }
  }

  for (const required of REQUIRED_TARBALL_ENTRIES) {
    if (!entries.includes(required)) {
      fail(`${pkg.label} tarball is missing required entry "${required}".`);
    }
  }

  const packed = readPackedManifest(pkg, tarball);

  if (packed.name !== pkg.manifest.name) {
    fail(
      `${pkg.label} packed name mismatch: expected "${pkg.manifest.name}", found "${packed.name ?? "(missing)"}".`,
    );
  }
  if (packed.version !== pkg.manifest.version) {
    fail(
      `${pkg.label} packed version mismatch: expected "${pkg.manifest.version}", found "${packed.version ?? "(missing)"}".`,
    );
  }
  if (packed.private === true) {
    fail(`${pkg.label} packed manifest is marked private.`);
  }

  assertNoWorkspaceProtocol(pkg, packed);
  assertPackedEntryPoints(pkg, packed);

  if (Object.keys(packed.dependencies ?? {}).length > 0) {
    fail(`${pkg.label} tarball must have zero runtime dependencies.`);
  }
  for (const entry of entries) {
    if (entry.includes("dist/vendor/core")) {
      fail(`${pkg.label} tarball must not contain vendored core: ${entry}`);
    }
  }

  const sizeKb = Math.ceil(fs.statSync(tarball).size / 1024);
  console.log(`  ${path.relative(PROJECT_ROOT, tarball)} (${entries.length} files, ${sizeKb} KB)`);
}

function logStep(current: number, total: number, message: string): void {
  console.log(`\n[${current}/${total}] ${message}`);
}

function preflight(
  targets: PackageConfig[],
  allPackages: PackageConfig[],
  buildSet: PackageConfig[],
  mode: "check" | "all" | "single",
): Map<PackageId, string> {
  const buildAll = buildSet.length === allPackages.length;

  logStep(1, 4, "Checking npm version availability");
  checkVersionAvailability(targets, allPackages, mode);

  logStep(
    2,
    4,
    buildAll ? "Building all packages" : `Building ${targets[0].label} and its dependencies`,
  );
  buildPackages(buildSet, buildAll);

  logStep(3, 4, "Running typecheck and tests");
  for (const pkg of targets) {
    console.log(`\n--- ${pkg.label} ---`);
    runPackageChecks(pkg);
    assertBuiltEntryPoints(pkg);
  }

  resetArtifacts();
  const tarballs = new Map<PackageId, string>();

  logStep(4, 4, "Packing tarballs and inspecting them");
  for (const pkg of targets) {
    const tarball = packPackage(pkg);
    inspectTarball(pkg, tarball);
    tarballs.set(pkg.id, tarball);
  }

  return tarballs;
}

function getPublishedVersions(name: string): string[] {
  const result = runCaptured("npm", ["view", name, "versions", "--json"], PROJECT_ROOT);

  if (result.status !== 0) {
    if (isNpmNotFound(result.stderr, result.stdout)) {
      return [];
    }
    const detail = result.stderr || result.stdout || `exit ${result.status}`;
    fail(`Could not inspect published versions for ${name} on npm.\nDetails: ${detail}`);
  }

  if (!result.stdout) {
    return [];
  }

  try {
    const parsed: unknown = JSON.parse(result.stdout);
    if (typeof parsed === "string") {
      return [parsed];
    }
    if (Array.isArray(parsed)) {
      return parsed.filter((entry): entry is string => typeof entry === "string");
    }
    return [];
  } catch (error) {
    fail(
      `Could not parse published versions for ${name}: ${
        error instanceof Error ? error.message : String(error)
      }`,
    );
  }
}

/**
 * Releases publish directly to `latest`. Prereleases publish to `next` and also
 * promote `latest` while the package still has no official (stable) release on npm.
 */
function publishPackage(tarball: string, name: string, version: string): void {
  const publishedVersions = getPublishedVersions(name);
  const [primaryTag, ...extraTags] = publishTagsFor(version, publishedVersions);

  runInherited(
    "npm",
    ["publish", tarball, "--access", "public", "--tag", primaryTag],
    PROJECT_ROOT,
  );

  for (const tag of extraTags) {
    console.log(
      `  promoting ${name}@${version} to dist-tag "${tag}" (no official release on npm yet)`,
    );
    runInherited("npm", ["dist-tag", "add", `${name}@${version}`, tag], PROJECT_ROOT);
  }
}

function printSummary(published: string[], failed: PackageConfig | null): void {
  console.error("\n=== Publish summary ===");
  console.error(`Published: ${published.length > 0 ? published.join(", ") : "(none)"}`);
  if (failed) {
    console.error(`Failed: ${failed.manifest.name}@${failed.manifest.version}`);
    console.error(
      "Note: npm publishing is not atomic. Successful packages above remain published.",
    );
  }
}

function publishTargets(targets: PackageConfig[], tarballs: Map<PackageId, string>): void {
  const published: string[] = [];

  for (const pkg of targets) {
    if (pkg.manifest.private === true) {
      fail(`Refusing to publish private package ${pkg.manifest.name}.`);
    }
  }

  for (const pkg of targets) {
    const tarball = tarballs.get(pkg.id);
    if (!tarball) {
      fail(`Missing tarball for ${pkg.label}.`);
    }

    console.log(`\n=== Publishing ${pkg.label}: ${pkg.manifest.name}@${pkg.manifest.version} ===`);

    try {
      publishPackage(tarball, String(pkg.manifest.name), String(pkg.manifest.version));
      published.push(`${pkg.manifest.name}@${pkg.manifest.version}`);
    } catch (error) {
      printSummary(published, pkg);
      throw error;
    }
  }

  console.log("\n=== Publish summary ===");
  console.log(`Published: ${published.join(", ")}`);
  console.log("All requested packages published successfully.");
}

function main(): void {
  const command = parseCommand(process.argv.slice(2));
  process.chdir(PROJECT_ROOT);

  const allPackages = PACKAGES.map((framework) => getPackageConfig(framework.id));
  validateRelease(allPackages);

  console.log(`repository: ${PROJECT_ROOT}`);
  console.log(
    "public packages: core, vanilla, react, vue, svelte, picker-vanilla, picker-react, picker-vue, picker-svelte",
  );

  let targets: PackageConfig[];
  let buildSet: PackageConfig[];
  let mode: "check" | "all" | "single";

  if (command === "check") {
    targets = allPackages;
    buildSet = allPackages;
    mode = "check";
  } else if (command === "all") {
    targets = allPackages;
    buildSet = allPackages;
    mode = "all";
  } else {
    const target = getPackageConfig(command as PackageId);
    targets = [target];
    buildSet = getBuildClosure(target);
    mode = "single";
  }

  if (command !== "check") {
    const npmUser = checkNpmAuthentication();
    console.log(`npm user: ${npmUser}`);
  }

  const tarballs = preflight(targets, allPackages, buildSet, mode);

  if (command === "check") {
    console.log(
      "\nAll package checks passed. Nothing was published. Run `pnpm npm:publish:all` (or one package command) to publish.",
    );
    return;
  }

  publishTargets(targets, tarballs);
}

try {
  main();
} catch (error) {
  console.error(`\nError: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
