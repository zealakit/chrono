import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { createId } from "@zealakit/ui-engine";
import { createCalendarController } from "../dist/calendar/index.js";
import { createDatePanelController } from "../dist/date/index.js";
import { createId as coreCreateId } from "../dist/foundation/index.js";
import { createMiniCalendarController } from "../dist/calendar/index.js";

/**
 * `[CH-ID-n]` id characterization for plan 08-1 Step 2: Core-generated ids come
 * from the engine's page-wide counter, so two controllers (and two bundled Core
 * copies) never share one. Adapters still pass framework ids for SSR; that path
 * is covered by the React/Vue SSR tests.
 */

describe("[CH-ID] engine ids in chrono-core", () => {
  test("[CH-ID-1] two calendars on one page get distinct engine ids", () => {
    const first = createCalendarController().getState();
    const second = createCalendarController().getState();
    const mini = createMiniCalendarController().getState();
    const panel = createDatePanelController().getState();

    assert.match(first.id, /^zealakit-chrono-calendar-\d+$/);
    assert.match(second.id, /^zealakit-chrono-calendar-\d+$/);
    assert.match(mini.id, /^zealakit-chrono-mini-calendar-\d+$/);
    assert.match(panel.id, /^zealakit-chrono-date-panel-\d+$/);

    const ids = [first.id, second.id, mini.id, panel.id];
    assert.equal(new Set(ids).size, ids.length, `ids collide: ${ids.join(", ")}`);
  });

  test("[CH-ID-2] the counter is shared with the engine, not per Core copy", () => {
    // Engine ids taken before and after each Core id must be consecutive with it:
    // a counter private to Core would not advance the engine's.
    const sequence = (id: string) => Number(id.slice(id.lastIndexOf("-") + 1));
    const next = () => sequence(createId("chrono-probe"));

    for (const [source, fromCore] of [
      ["createId", () => coreCreateId("chrono-probe")],
      ["nextId", () => createCalendarController().getState().id],
    ] as const) {
      const before = next();
      const core = sequence(fromCore());
      const after = next();
      assert.deepEqual([core, after], [before + 1, before + 2], source);
    }
  });

  test("[CH-ID-3] an app-provided id is kept verbatim", () => {
    const calendar = createCalendarController({ id: "app-calendar" }).getState();
    assert.equal(calendar.id, "app-calendar");
    const panel = createDatePanelController({ id: "app-panel" }).getState();
    assert.equal(panel.id, "app-panel");
  });
});
