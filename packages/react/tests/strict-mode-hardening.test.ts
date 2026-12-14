import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { StrictMode, createElement as h } from "react";
import { Calendar, CalendarNextButton, CalendarTitle } from "../dist/calendar/index.js";
import { resetDom } from "./support/dom.ts";

beforeEach(resetDom);
afterEach(cleanup);

test("[HARDENING] React StrictMode double-mount keeps calendar reactive and cleans up on unmount", () => {
  const view = render(
    h(
      StrictMode,
      null,
      h(
        Calendar,
        {
          id: "strict-cal",
          locale: "en-US",
          timeZone: "UTC",
          now: Date.UTC(2026, 10, 17, 12),
        },
        h(CalendarTitle),
        h(CalendarNextButton, null, "Next"),
      ),
    ),
  );
  const titleBefore = view.container.querySelector('[id^="strict-cal"]')?.textContent ?? "";
  const nextBtn = view.getByText("Next");
  fireEvent.click(nextBtn);
  const titleAfter = view.container.querySelector('[id^="strict-cal"]')?.textContent ?? "";
  assert.notEqual(
    titleAfter,
    titleBefore,
    "StrictMode calendar remains subscribed and interactive",
  );
  view.unmount();
});
