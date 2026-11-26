import assert from "node:assert/strict";
import { after, afterEach, test } from "node:test";
import {
  calendarSource,
  cleanupFixtures,
  entryUrl,
  miniSource,
  mountSource,
  type Mounted,
} from "./support/reference.ts";
import { resetDom } from "./support/dom.ts";
import { clean, renderOnServer } from "./support/server-render.ts";

/**
 * `[NQ11]` hydration: hydrate the server markup with no mismatch, keeping the
 * server's markup, ids and ARIA, with and without an app id.
 */

const options = {
  locale: "en-US",
  timeZone: "Asia/Ho_Chi_Minh",
  now: Date.UTC(2026, 10, 17, 23, 30),
  weekStartsOn: 1,
};
const live: Mounted[] = [];

afterEach(() => {
  for (const mounted of live.splice(0)) mounted.destroy();
  resetDom();
});
after(cleanupFixtures);

const ids = (html: string) => html.match(/ (id|aria-[a-z]+)="[^"]*"/g) ?? [];

async function hydrates(source: string, props: object, tag: string) {
  const server = renderOnServer(source, props);
  const warnings: string[] = [];
  const { warn, error } = console;
  console.warn = console.error = (...args: unknown[]) => void warnings.push(args.join(" "));
  try {
    const mounted = await mountSource(source, props, server);
    live.push(mounted);
    assert.deepEqual(
      warnings.filter((message) => /hydrat|mismatch/i.test(message)),
      [],
      `${tag}: no hydration warnings`,
    );
    assert.equal(clean(mounted.target.innerHTML), clean(server), `${tag}: same markup`);
    assert.deepEqual(ids(clean(mounted.target.innerHTML)), ids(clean(server)), `${tag}: same ids`);
    assert.ok(ids(clean(server)).length > 0, `${tag}: there are ids or ARIA to compare`);
  } finally {
    console.warn = warn;
    console.error = error;
  }
}

for (const id of ["cal", undefined]) {
  const label = id ? "with an app id" : "with a generated id";
  test(`[NQ11] the calendar views hydrate without a mismatch, ${label}`, async () => {
    for (const view of ["month", "week", "workWeek", "day", "agenda", "multiMonth"]) {
      await hydrates(calendarSource(entryUrl), { ...options, id, defaultView: view }, view);
    }
  });

  test(`[NQ11] the mini calendar hydrates without a mismatch, ${label}`, async () => {
    await hydrates(miniSource(entryUrl), { ...options, id }, "mini");
  });
}
