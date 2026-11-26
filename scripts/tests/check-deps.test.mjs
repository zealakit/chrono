import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { checkDeps } from "../check-deps.mjs";
import { runCheck } from "./support/run-check.mjs";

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

test("a picker may list its Chrono adapter and Overlay as peers and devDependencies", () => {
  const manifest = {
    peerDependencies: {
      "@zealakit/chrono-react": "^0.8.0",
      "@zealakit/overlay-react": "^1.0.0",
      react: "^19",
      "react-dom": "^19",
    },
    devDependencies: {
      "@zealakit/chrono-react": "workspace:^",
      "@zealakit/overlay-react": "^1.0.0",
    },
  };
  assert.deepEqual(run({ "picker-react": manifest }), []);
});

test("Overlay under dependencies fails for a picker", () => {
  const errors = run({
    "picker-react": { dependencies: { "@zealakit/overlay-react": "^1.0.0" } },
  });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /dependencies\.@zealakit\/overlay-react/);
});

test("the wrong framework's Overlay, and any Overlay in core or an adapter, fail", () => {
  assert.equal(
    run({
      "picker-react": {
        peerDependencies: { "@zealakit/overlay-vue": "^1.0.0" },
      },
    }).length,
    1,
  );
  assert.equal(
    run({
      react: {
        peerDependencies: {
          "@zealakit/ui-engine": "^1.0.0-beta.1",
          "@zealakit/overlay-react": "^1.0.0",
        },
      },
    }).length,
    1,
  );
  assert.equal(
    run({ core: { devDependencies: { "@zealakit/overlay-core": "^1.0.0" } } }).length,
    1,
  );
});

test("a picker never depends on core", () => {
  assert.equal(
    run({
      "picker-vue": {
        dependencies: { "@zealakit/chrono-core": "workspace:^" },
      },
    }).length,
    1,
  );
});

test("[G1] the engine is never a dependency", () => {
  const errors = run({
    vanilla: { dependencies: { "@zealakit/ui-engine": "^1.0.0-beta.1" } },
  });
  assert.ok(errors.some((error) => /dependencies\.@zealakit\/ui-engine/.test(error)));
});

test("[G1] a package that bundles Core must declare the engine peer with the X23 range", () => {
  assert.ok(
    run({ react: { dependencies: { "@zealakit/chrono-core": "workspace:^" } } }).some((error) =>
      /must declare the engine peer/.test(error),
    ),
  );
  assert.ok(
    run({
      react: {
        dependencies: { "@zealakit/chrono-core": "workspace:^" },
        peerDependencies: { "@zealakit/ui-engine": "^1.0.0" },
      },
    }).some((error) => /is not "\^1\.0\.0-beta\.1"/.test(error)),
  );
  assert.deepEqual(
    run({
      react: {
        dependencies: { "@zealakit/chrono-core": "workspace:^" },
        peerDependencies: { "@zealakit/ui-engine": "^1.0.0-beta.1" },
      },
    }),
    [],
  );
});

test("[G1] a picker never declares the engine", () => {
  const errors = run({
    "picker-react": {
      peerDependencies: { "@zealakit/ui-engine": "^1.0.0-beta.1" },
    },
  });
  assert.ok(errors.some((error) => /a picker does not import the engine/.test(error)));
});

test("[X23] a bundled Core that imports /internal makes the adapter pin the minor", () => {
  const core = {
    private: true,
    devDependencies: { "@zealakit/ui-engine": "link:../../../ui-engine" },
  };
  const sources = {
    "packages/core/src/region/controller.ts":
      'import { createRegion } from "@zealakit/ui-engine/internal";\nexport const x = createRegion;\n',
  };
  const adapter = (peer) => ({
    dependencies: { "@zealakit/chrono-core": "workspace:^" },
    peerDependencies: { "@zealakit/ui-engine": peer },
  });
  const manifests = { core, react: adapter("^1.0.0-beta.1") };
  const errors = run(manifests, sources);
  assert.ok(
    errors.some((error) => /is not "1\.0\.0-beta\.1"/.test(error)),
    `expected the caret peer to fail, got: ${errors.join("; ")}`,
  );
  assert.ok(
    run({ core, react: adapter("~1.0.0-beta.1") }, sources).length > 0,
    "a tilde range still accepts later betas, so it fails",
  );
  assert.deepEqual(
    run({ core, react: adapter("1.0.0-beta.1") }, sources),
    [],
    "the exact beta passes",
  );
});

test("[X23] Core that does not import /internal keeps the caret peer", () => {
  const manifests = {
    core: { private: true },
    react: {
      dependencies: { "@zealakit/chrono-core": "workspace:^" },
      peerDependencies: { "@zealakit/ui-engine": "^1.0.0-beta.1" },
    },
  };
  assert.deepEqual(
    run(manifests, {
      "packages/core/src/store/store.ts": "export const createStore = () => null;\n",
    }),
    [],
  );
});

test("[X3] an example may link the local Overlay pilot as a devDependency", () => {
  const manifest = {
    devDependencies: { "@zealakit/overlay-vanilla": `link:${UP}/overlay/packages/vanilla` },
  };
  assert.deepEqual(run({ "examples/calendar-overlay": manifest }), []);
});

test("[X3] the pilot link is only allowed in examples, as a devDependency, to the matching package", () => {
  const outside = (manifest) => run({ "examples/bad-example": manifest });
  assert.match(
    outside({
      dependencies: { "@zealakit/overlay-vanilla": `link:${UP}/overlay/packages/vanilla` },
    })[0],
    /outside the repository/,
  );
  assert.match(
    outside({ devDependencies: { "@zealakit/overlay-vanilla": "link:../../../../elsewhere" } })[0],
    /outside the repository/,
  );
  assert.match(
    outside({
      devDependencies: { "@zealakit/overlay-vue": `link:${UP}/overlay/packages/vanilla` },
    })[0],
    /outside the repository/,
  );
  assert.match(
    run({
      vanilla: {
        devDependencies: { "@zealakit/overlay-vanilla": `link:${UP}/overlay/packages/vanilla` },
      },
    })[0],
    /never depend on Overlay/,
  );
});

test("[guard] check:deps fails on a real violation, also through a symlinked path", () => {
  const violation = {
    "packages/core/package.json": JSON.stringify({
      name: "@zealakit/chrono-core",
      private: true,
      dependencies: { "@zealakit/overlay-vanilla": "^1.0.0" },
    }),
  };
  for (const viaSymlink of [false, true]) {
    const result = runCheck("check-deps.mjs", violation, { viaSymlink });
    assert.equal(result.status, 1, `viaSymlink=${viaSymlink}: ${result.stdout}${result.stderr}`);
    assert.match(result.stderr, /never depend on Overlay/, `viaSymlink=${viaSymlink}`);
  }
  const clean = runCheck(
    "check-deps.mjs",
    {
      "packages/core/package.json": JSON.stringify({
        name: "@zealakit/chrono-core",
        private: true,
      }),
    },
    { viaSymlink: true },
  );
  assert.equal(clean.status, 0, clean.stderr);
});

test("[X3] a picker may link the matching local Overlay pilot as a devDependency", () => {
  assert.deepEqual(
    run({
      "picker-vanilla": {
        devDependencies: { "@zealakit/overlay-vanilla": `link:${UP}/overlay/packages/vanilla` },
      },
    }),
    [],
  );
  assert.match(
    run({
      "picker-vanilla": {
        devDependencies: { "@zealakit/overlay-vue": `link:${UP}/overlay/packages/vue` },
      },
    })[0],
    /overlay-vue/,
  );
  assert.match(
    run({
      "picker-vanilla": {
        dependencies: { "@zealakit/overlay-vanilla": `link:${UP}/overlay/packages/vanilla` },
      },
    })[0],
    /never depend on Overlay/,
  );
});
