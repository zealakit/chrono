import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import {
  type VanillaPicker,
  createDatePicker,
  createDateRangePicker,
  createTimePicker,
  initPickers,
} from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

const NOW = Date.UTC(2026, 10, 17, 12);
const wait = (ms = 40) => new Promise((r) => setTimeout(r, ms));
const live: VanillaPicker[] = [];
beforeEach(resetDom);
afterEach(() => {
  for (const p of live.splice(0)) p.destroy();
});

const markup = (kind: string, field: string, panel: string, attrs = "") => `
<div data-chrono-picker="${kind}" id="host" ${attrs}>
  <div id="field" ${field} data-locale="en-US" data-time-zone="UTC" data-now="${NOW}"></div>
  <button data-trigger type="button">Open</button>
  <div data-content hidden><div ${panel} data-locale="en-US" data-time-zone="UTC" data-now="${NOW}"></div></div>
</div>`;
const mountHost = (html: string): HTMLElement => {
  document.body.innerHTML = html;
  return document.getElementById("host") as HTMLElement;
};
const trigger = () => document.querySelector("[data-trigger]") as HTMLElement;
const content = () => document.querySelector("[data-content]") as HTMLElement;
const isOpen = () =>
  !content().hasAttribute("hidden") && content().getAttribute("data-state") !== "closed";
const day = (key: string) =>
  document.body.querySelector(
    `[data-chrono-key="${key}"]:not([data-outside-month])`,
  ) as HTMLElement;
const click = (el: Element) => el.dispatchEvent(new window.MouseEvent("click", { bubbles: true }));
const pointer = (el: Element) =>
  el.dispatchEvent(
    new (window as never as { PointerEvent: typeof PointerEvent }).PointerEvent("pointerdown", {
      bubbles: true,
      button: 0,
      isPrimary: true,
      pointerType: "mouse",
    }),
  );
const key = (el: Element, init: KeyboardEventInit) =>
  el.dispatchEvent(
    new window.KeyboardEvent("keydown", {
      bubbles: true,
      cancelable: true,
      ...init,
    }),
  );
const date = (options = {}) => {
  const picker = createDatePicker(
    mountHost(markup("date", "data-chrono-date-input", "data-chrono-date-panel")),
    options,
  );
  live.push(picker);
  return picker;
};

test("the trigger opens a labelled dialog and sets the ARIA contract", async () => {
  date();
  assert.equal(isOpen(), false);
  click(trigger());
  await wait();
  assert.equal(isOpen(), true);
  assert.equal(content().getAttribute("role"), "dialog");
  assert.equal(content().getAttribute("aria-label"), "Choose date");
  assert.equal(trigger().getAttribute("aria-haspopup"), "dialog");
  assert.equal(trigger().getAttribute("aria-expanded"), "true");
});

test("Alt+ArrowDown on the field opens it, plain keys do not", async () => {
  date();
  const field = document.getElementById("field") as HTMLElement;
  key(field, { key: "ArrowDown" });
  await wait();
  assert.equal(isOpen(), false);
  key(field, { key: "ArrowDown", altKey: true });
  await wait();
  assert.equal(isOpen(), true);
});

test("picking a day commits, closes and returns focus to the trigger", async () => {
  const commits: unknown[] = [];
  const reasons: string[] = [];
  date({
    onValueCommit: (e: CustomEvent) => commits.push(e.detail.value),
    onOpenChange: (_o: boolean, r: string) => reasons.push(r),
  });
  click(trigger());
  await wait();
  click(day("2026-11-20"));
  await wait();
  assert.equal(isOpen(), false);
  assert.deepEqual(commits, ["2026-11-20"]);
  assert.deepEqual(reasons, ["trigger", "commit"]);
  assert.equal(document.activeElement, trigger());
});

test("a press on a field segment keeps it open; a press outside closes", async () => {
  date();
  click(trigger());
  await wait();
  pointer(document.querySelector("#field [data-chrono-part]") as Element);
  await wait();
  assert.equal(isOpen(), true, "still open");
  pointer(document.body);
  await wait();
  assert.equal(isOpen(), false);
});

test("Escape closes the popup and reports the reason", async () => {
  const reasons: string[] = [];
  date({ onOpenChange: (_o: boolean, r: string) => reasons.push(r) });
  click(trigger());
  await wait();
  key(content(), { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false);
  assert.deepEqual(reasons, ["trigger", "escape"]);
});

test("a range stays open after the first pick, Escape cancels the draft, the second pick closes", async () => {
  const picker = createDateRangePicker(
    mountHost(markup("date-range", "data-chrono-date-range-input", "data-chrono-date-range-panel")),
  );
  live.push(picker);
  click(trigger());
  await wait();
  click(day("2026-11-10"));
  await wait();
  assert.equal(isOpen(), true);
  key(day("2026-11-10"), { key: "Escape" });
  await wait();
  assert.equal(isOpen(), true, "Escape cancels the draft only");
  click(day("2026-11-10"));
  await wait();
  click(day("2026-11-14"));
  await wait();
  assert.equal(isOpen(), false);
});

test("time pickers get their own label, and initPickers reads the markup", async () => {
  const picker = createTimePicker(
    mountHost(markup("time", "data-chrono-time-input", "data-chrono-time-panel")),
  );
  assert.equal(content().getAttribute("aria-label"), "Choose time");
  picker.destroy();
  document.body.innerHTML = markup(
    "date",
    "data-chrono-date-input",
    "data-chrono-date-panel",
    'data-placement="bottom-end" data-offset="4"',
  );
  const stop = initPickers();
  click(trigger());
  await wait();
  assert.equal(isOpen(), true);
  stop();
});

test("Escape pressed on the page closes the popup and reports escape", async () => {
  const reasons: string[] = [];
  date({ onOpenChange: (_o: boolean, r: string) => reasons.push(r) });
  click(trigger());
  await wait();
  key(document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false);
  assert.deepEqual(reasons, ["trigger", "escape"]);
});

test("[CH-PICK-1] mount: trigger and panel ids/ARIA/state, absolute panel, hidden visibility", () => {
  date();
  const triggerElement = trigger();
  const contentElement = content();
  assert.ok(triggerElement.id, "the trigger has an id");
  assert.ok(contentElement.id, "the panel has an id");
  assert.equal(triggerElement.getAttribute("aria-haspopup"), "dialog");
  assert.equal(triggerElement.getAttribute("aria-expanded"), "false");
  assert.equal(triggerElement.getAttribute("aria-controls"), null, "no controls while closed");
  assert.equal(triggerElement.getAttribute("data-state"), "closed");
  assert.equal(contentElement.getAttribute("data-state"), "closed");
  assert.equal(contentElement.hasAttribute("data-closed"), true);
  assert.equal(contentElement.hasAttribute("data-open"), false);
  assert.equal(contentElement.style.position, "absolute");
  assert.equal(contentElement.style.visibility, "hidden");
});

test("[CH-PICK-1] open: controls, data-open, placement and visible panel", async () => {
  date();
  click(trigger());
  await wait();
  const triggerElement = trigger();
  const contentElement = content();
  assert.equal(triggerElement.getAttribute("aria-expanded"), "true");
  assert.equal(triggerElement.getAttribute("aria-controls"), contentElement.id);
  assert.equal(triggerElement.getAttribute("data-state"), "open");
  assert.equal(contentElement.getAttribute("data-state"), "open");
  assert.equal(contentElement.hasAttribute("data-open"), true);
  assert.equal(contentElement.hasAttribute("data-closed"), false);
  assert.equal(contentElement.style.visibility, "visible");
  assert.equal(contentElement.getAttribute("data-placement"), "bottom-start");
});

test("[CH-PICK-1] close by API, Escape and outside press: state closed before hidden", async () => {
  const picker = date();
  click(trigger());
  await wait();
  picker.close();
  assert.equal(content().getAttribute("data-state"), "closed");
  assert.equal(content().hasAttribute("data-closed"), true);
  assert.equal(trigger().getAttribute("aria-expanded"), "false");
  assert.equal(trigger().getAttribute("aria-controls"), null);
  assert.equal(content().hasAttribute("hidden"), false, "hidden only after the exit");
  await wait(80);
  assert.equal(content().hasAttribute("hidden"), true, "hidden after the exit");
  assert.equal(content().style.visibility, "hidden");

  click(trigger());
  await wait();
  key(content(), { key: "Escape" });
  await wait(80);
  assert.equal(content().hasAttribute("hidden"), true);

  click(trigger());
  await wait();
  pointer(document.body);
  await wait(80);
  assert.equal(content().hasAttribute("hidden"), true);
  assert.equal(trigger().getAttribute("aria-expanded"), "false");
});

test("[CH-PICK-1] defaultOpen is open synchronously; reopen keeps one panel and restored state", async () => {
  date({ defaultOpen: true });
  assert.equal(isOpen(), true, "defaultOpen is open before a microtask");
  const contentElement = content();
  assert.equal(contentElement.style.visibility, "visible");
  const picker = live[0];
  picker.close();
  await wait(80);
  assert.equal(contentElement.hasAttribute("hidden"), true);
  click(trigger());
  await wait();
  assert.equal(isOpen(), true);
  assert.equal(contentElement.style.visibility, "visible");
});

test("[CH-PICK-1] portal moves the panel; offset/align positioning is still applied", async () => {
  mountHost(markup("date", "data-chrono-date-input", "data-chrono-date-panel"));
  const target = document.createElement("div");
  target.id = "portal-target";
  document.body.append(target);
  const picker = createDatePicker(document.getElementById("host") as HTMLElement, {
    portal: target,
    offset: 10,
    alignOffset: 5,
  });
  live.push(picker);
  click(trigger());
  await wait();
  assert.equal(content().parentElement, target, "the panel portals into the chosen element");
  assert.equal(content().style.position, "absolute");
  assert.ok(content().style.left, "left is positioned");
  assert.ok(content().style.top, "top is positioned");
  assert.equal(content().getAttribute("data-side"), "bottom");
  assert.equal(content().getAttribute("data-placement"), "bottom-start");
});

test("[CH-PICK-1] destroy removes listeners and leaves the panel closed", async () => {
  const picker = date();
  picker.destroy();
  live.splice(live.indexOf(picker), 1);
  assert.equal(trigger().getAttribute("aria-expanded"), "false");
  assert.equal(content().hasAttribute("hidden"), true);
  click(trigger());
  await wait();
  assert.equal(isOpen(), false, "a destroyed picker does not open");
});

test("initPickers ignores invalid data-portal selectors without throwing", () => {
  document.body.innerHTML = markup(
    "date",
    "data-chrono-date-input",
    "data-chrono-date-panel",
    'data-portal="123"',
  );
  let stop: (() => void) | undefined;
  assert.doesNotThrow(() => {
    stop = initPickers();
  });
  stop?.();
});
