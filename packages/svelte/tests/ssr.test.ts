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

const options = {
  id: "cal",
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

async function same(source: string, props: object) {
  const server = renderOnServer(source, props);
  const mounted = await mountSource(source, props);
  live.push(mounted);
  assert.equal(clean(mounted.target.innerHTML), clean(server));
  return server;
}

test("server render equals the client's first render (calendar views)", async () => {
  for (const view of ["month", "week", "workWeek", "day", "agenda", "multiMonth"]) {
    const html = await same(calendarSource(entryUrl), {
      ...options,
      defaultView: view,
    });
    assert.match(html, /data-chrono-calendar/);
  }
});

test("today comes from `now` and `timeZone`, not the server clock", async () => {
  const html = await same(calendarSource(entryUrl), options);
  assert.match(
    html,
    /data-chrono-key="2026-11-18"[^>]*data-today|data-today[^>]*data-chrono-key="2026-11-18"/,
  );
});

test("server render equals the client's first render (mini calendar)", async () => {
  await same(miniSource(entryUrl), { ...options, id: "mini" });
});
