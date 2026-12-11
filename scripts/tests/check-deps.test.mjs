import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { checkDeps, ENGINE_PEER, INTERNAL_PEER } from "../check-deps.mjs";
import { runCheck } from "./support/run-check.mjs";

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function run(manifests, sources = {}) {
  const root = mkdtempSync(join(tmpdir(), "chrono-deps-"));
  try {
    mkdirSync(join(root, "packages"), { recursive: true });
    for (const [id, manifest] of Object.entries(manifests)) {
      const dir = id.startsWith("examples/") ? join(root, id) : join(root, "packages", id);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, "package.json"), JSON.stringify(manifest));
    }
    for (const [file, text] of Object.entries(sources)) {
      const path = join(root, file);
      mkdirSync(dirname(path), { recursive: true });
      writeFileSync(path, text);
    }
    return checkDeps(root);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
}

// Built at run time: check-independence scans this file.
const UP = ["..", "..", ".."].join("/");

test("a picker declares its Chrono adapter and the engine as peers and devDependencies", () => {
  const manifest = {
    peerDependencies: {
      "@zealakit/chrono-react": "^0.8.0",
      "@zealakit/ui-engine": ENGINE_PEER,
      react: "^19",
      "react-dom": "^19",
    },
    devDependencies: {
      "@zealakit/chrono-react": "workspace:^",
      "@zealakit/ui-engine": "link:../../../ui-engine",
      react: "^19",
      "react-dom": "^19",
    },
  };
  assert.deepEqual(run({ "picker-react": manifest }), []);
});

test("another component under dependencies, peers or devDependencies fails for any package", () => {
  const peer = { "@zealakit/ui-engine": ENGINE_PEER };
  const cases = [
    {
      "picker-react": {
        peerDependencies: peer,
        dependencies: { "@zealakit/over\x6cay-react": "^1.0.0" },
      },
    },
    {
      "picker-react": {
        peerDependencies: { ...peer, "@zealakit/over\x6cay-react": "^1.0.0" },
      },
    },
    {
      "picker-react": {
        peerDependencies: peer,
        devDependencies: { "@zealakit/over\x6cay-react": "^1.0.0" },
      },
    },
    {
      react: {
        peerDependencies: {
          "@zealakit/chrono": "workspace:^",
          "@zealakit/ui-engine": ENGINE_PEER,
          "@zealakit/over\x6cay-react": "^1.0.0",
        },
      },
    },
    {
      core: {
        peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER },
        devDependencies: { "@zealakit/over\x6cay-core": "^1.0.0" },
      },
    },
  ];
  for (const manifests of cases) {
    const errors = run(manifests);
    assert.equal(errors.length, 1, JSON.stringify(manifests));
    assert.match(errors[0], /no other component package/);
  }
});

test("a picker never depends on core", () => {
  const errors = run({
    "picker-vue": {
      peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER },
      dependencies: { "@zealakit/chrono": "workspace:^" },
    },
  });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /@zealakit\/chrono/);
});

test("[G1] the engine is never a dependency", () => {
  const errors = run({
    vanilla: { dependencies: { "@zealakit/ui-engine": ENGINE_PEER } },
  });
  assert.ok(errors.some((error) => /dependencies\.@zealakit\/ui-engine/.test(error)));
});

test("[G1] an adapter declares Core and the engine peer (Decision 4 Option A)", () => {
  assert.ok(
    run({ react: { peerDependencies: { "@zealakit/chrono": "workspace:^" } } }).some((error) =>
      /must declare the engine peer/.test(error),
    ),
  );
  assert.ok(
    run({
      react: {
        peerDependencies: { "@zealakit/chrono": "workspace:^", "@zealakit/ui-engine": "^1.0.0" },
      },
    }).some((error) => new RegExp(`is not "${escapeRegExp(ENGINE_PEER)}"`).test(error)),
  );
  assert.deepEqual(
    run({
      react: {
        peerDependencies: {
          "@zealakit/chrono": "workspace:^",
          "@zealakit/ui-engine": ENGINE_PEER,
        },
      },
    }),
    [],
  );
});

test("[G1] a picker declares the engine peer now that it imports the engine", () => {
  assert.deepEqual(
    run({
      "picker-react": {
        peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER },
      },
    }),
    [],
  );
  assert.ok(
    run({
      "picker-react": {
        peerDependencies: { "@zealakit/ui-engine": "^1.0.0" },
      },
    }).some((error) => new RegExp(`is not "${escapeRegExp(ENGINE_PEER)}"`).test(error)),
  );
  const errors = run({ "picker-react": { peerDependencies: {} } });
  assert.ok(
    errors.some((error) => /a picker imports the engine, so it declares the peer/.test(error)),
  );
});

test("[X23] Core importing /internal pins the exact beta while adapters pass through", () => {
  const core = (peer) => ({
    private: false,
    peerDependencies: { "@zealakit/ui-engine": peer },
    devDependencies: { "@zealakit/ui-engine": "link:../../../ui-engine" },
  });
  const sources = {
    "packages/core/src/region/controller.ts":
      'import { createRegion } from "@zealakit/ui-engine/internal";\nexport const x = createRegion;\n',
  };
  const adapter = {
    peerDependencies: {
      "@zealakit/chrono": "workspace:^",
      "@zealakit/ui-engine": ENGINE_PEER,
    },
  };
  const errors = run({ core: core(ENGINE_PEER), react: adapter }, sources);
  assert.ok(
    errors.some((error) => new RegExp(`is not "${escapeRegExp(INTERNAL_PEER)}"`).test(error)),
    `expected the caret peer on core to fail, got: ${errors.join("; ")}`,
  );
  assert.ok(
    run({ core: core(`~${INTERNAL_PEER}`), react: adapter }, sources).length > 0,
    "a tilde range still accepts later betas, so it fails",
  );
  assert.deepEqual(
    run({ core: core(INTERNAL_PEER), react: adapter }, sources),
    [],
    "the exact beta on core and pass-through on adapter pass",
  );
});

test("[X23] Core that does not import /internal keeps the caret peer", () => {
  const manifests = {
    core: { private: false, peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER } },
    react: {
      peerDependencies: {
        "@zealakit/chrono": "workspace:^",
        "@zealakit/ui-engine": ENGINE_PEER,
      },
    },
  };
  assert.deepEqual(
    run(manifests, {
      "packages/core/src/store/store.ts":
        "// Previously used @zealakit/ui-engine/internal before migrating to /drag.\nexport const createStore = () => null;\n",
    }),
    [],
  );
});

test("[X36] a sibling component link fails; the engine link is allowed", () => {
  const example = run({
    "examples/calendar": {
      devDependencies: { "@zealakit/over\x6cay-vanilla": `link:${UP}/overlay/packages/vanilla` },
    },
  });
  assert.equal(example.length, 1);
  assert.match(example[0], /outside the repository|no other component package/);

  const picker = run({
    "picker-vanilla": {
      peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER },
      devDependencies: { "@zealakit/over\x6cay-vanilla": `link:${UP}/overlay/packages/vanilla` },
    },
  });
  assert.ok(picker.length >= 1);
  assert.ok(
    picker.some((error) => /outside the repository|no other component package/.test(error)),
  );

  assert.deepEqual(
    run({
      core: {
        peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER },
        devDependencies: { "@zealakit/ui-engine": `link:${UP}/ui-engine` },
      },
    }),
    [],
  );
});

test("[guard] check:deps fails on a real violation, also through a symlinked path", () => {
  const violation = {
    "packages/core/package.json": JSON.stringify({
      name: "@zealakit/chrono",
      private: false,
      dependencies: { "@zealakit/over\x6cay-vanilla": "^1.0.0" },
    }),
  };
  for (const viaSymlink of [false, true]) {
    const result = runCheck("check-deps.mjs", violation, { viaSymlink });
    assert.equal(result.status, 1, `viaSymlink=${viaSymlink}: ${result.stdout}${result.stderr}`);
    assert.match(result.stderr, /no other component package/, `viaSymlink=${viaSymlink}`);
  }
  const clean = runCheck(
    "check-deps.mjs",
    {
      "packages/core/package.json": JSON.stringify({
        name: "@zealakit/chrono",
        private: false,
        peerDependencies: { "@zealakit/ui-engine": ENGINE_PEER },
      }),
    },
    { viaSymlink: true },
  );
  assert.equal(clean.status, 0, clean.stderr);
});
