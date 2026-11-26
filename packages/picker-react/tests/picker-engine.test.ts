import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import {
  createElement as h,
  type ComponentType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  createFocusScope,
  createLayer,
  type FocusScopeHandle,
  type LayerHandle,
} from "@zealakit/ui-engine";
import { DatePicker } from "../dist/index.js";
import { resetDom } from "./support/dom.ts";

/**
 * `[CH-PICK-n]` on the engine-based Overlay pilot (plan 08-3 Step 2).
 *
 * Item 3 (an inner time list/month menu registering its own layer): does not
 * apply — the picker creates one popover; its panels are plain grid/listbox
 * components (one Escape closes the picker, pinned by [CH-PICK-1]).
 * Item 5 (calendar drag inside a picker): does not apply — pickers host the
 * read-only panels, not the Calendar (`[CH-PICK-5]` asserts no drag surface).
 */

const NOW = Date.UTC(2026, 10, 17, 12);
const wait = (ms = 30) => act(() => new Promise<void>((resolve) => setTimeout(resolve, ms)));
const base = { locale: "en-US", timeZone: "UTC", now: NOW };

type AnyPart = ComponentType<Record<string, unknown>>;
/** Parts take generated prop records; this is the test's one structural cast, no `never`/`any`. */
const part = (component: unknown) => component as AnyPart;
const need = <T>(value: T | null | undefined, label: string): T => {
  if (value === null || value === undefined) throw new Error(`${label} is missing`);
  return value;
};
const picker = (inputProps: Record<string, unknown> = {}) =>
  h(
    part(DatePicker.Root),
    { ...base },
    h(part(DatePicker.Input), { "data-testid": "input", ...inputProps }),
    h(part(DatePicker.Trigger), { "data-testid": "trigger" }, "Open"),
    h(part(DatePicker.Content), { "data-testid": "content" }, h(part(DatePicker.Panel))),
  );
const content = () => document.querySelector<HTMLElement>('[data-testid="content"]');
const trigger = () => document.querySelector<HTMLElement>('[data-testid="trigger"]');
const isOpen = () => content()?.getAttribute("data-state") === "open";

/** A modal Dialog host built from ui-engine primitives (X36: no overlay). */
function EngineDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const content = contentRef.current;
    if (!content) return;
    let layer: LayerHandle | null = createLayer({
      element: content,
      modal: true,
      inside: triggerRef.current ? [triggerRef.current] : [],
      dismiss: { escapeKey: true, outsidePress: true },
      onDismiss: () => setOpen(false),
    });
    const scope: FocusScopeHandle | null = createFocusScope({
      container: content,
      trap: true,
      initialFocus: "first",
      returnFocus: false,
      layer,
    });
    scope.activate();
    return () => {
      scope.deactivate({ returnFocus: false });
      layer?.release();
      layer = null;
    };
  }, [open]);
  return h(
    "div",
    null,
    h(
      "button",
      {
        type: "button",
        "data-testid": "dialog-trigger",
        ref: triggerRef,
        onClick: () => setOpen(true),
      },
      "Open dialog",
    ),
    h(
      "div",
      {
        "data-testid": "dialog-content",
        hidden: !open,
        ref: contentRef,
        "data-state": open ? "open" : "closed",
      },
      open ? children : null,
    ),
  );
}

beforeEach(resetDom);
afterEach(cleanup);

test("[CH-PICK-1] open, Escape closes and returns focus; an outside press closes; a field press does not close-reopen (E4)", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(isOpen(), true);

  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false);
  assert.equal(document.activeElement, trigger(), "focus returns to the field control");

  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  fireEvent.pointerDown(document.body, { isPrimary: true, button: 0, pointerType: "mouse" });
  await wait();
  assert.equal(isOpen(), false, "an outside press closes it");

  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  const segment = document.querySelector<HTMLElement>('[data-testid="input"] [data-chrono-part]');
  assert.ok(segment);
  fireEvent.pointerDown(segment, { isPrimary: true, button: 0, pointerType: "mouse" });
  await wait();
  assert.equal(isOpen(), true, "a press on the field keeps it open (E4)");
});

test("[CH-PICK-1] Escape from outside the picker (focus on the page) closes the top picker", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  (document.activeElement as HTMLElement | null)?.blur();
  fireEvent.keyDown(document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "the engine layer closes the picker from a page-level Escape");
});

test("[CH-PICK-2] a text-mode input handles Escape itself and keeps the popover open (E3, pinned)", async () => {
  render(picker({ mode: "text" }));
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  const input = document.querySelector<HTMLInputElement>('[data-testid="input"] input');
  assert.ok(input, "the text-mode input exists");
  input.focus();
  fireEvent.change(input, { target: { value: "2026-11-17" } });
  fireEvent.keyDown(input, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), true, "the input consumed Escape; the popover stays open");
});

test("[CH-PICK-4] inside an Overlay Dialog: the first Escape closes the picker, the second the Dialog; a press inside the Dialog closes only the picker", async () => {
  const result = render(h(EngineDialog, null, picker()));
  fireEvent.click(result.getByTestId("dialog-trigger"));
  await wait(60);
  assert.equal(
    result.queryByTestId("dialog-content")?.getAttribute("data-state"),
    "open",
    "the Dialog opens",
  );

  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(isOpen(), true, "the picker opens inside the Dialog");

  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait(60);
  assert.equal(isOpen(), false, "the first Escape closes the picker");
  assert.equal(
    result.queryByTestId("dialog-content")?.getAttribute("data-state"),
    "open",
    "the Dialog is still open",
  );

  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait(60);
  assert.equal(
    result.queryByTestId("dialog-content")?.getAttribute("data-state"),
    "closed",
    "the second Escape closes the Dialog",
  );

  fireEvent.click(result.getByTestId("dialog-trigger"));
  await wait(60);
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  fireEvent.pointerDown(result.getByTestId("dialog-content"), {
    isPrimary: true,
    button: 0,
    pointerType: "mouse",
  });
  await wait(60);
  assert.equal(isOpen(), false, "the press closes only the picker");
  assert.equal(
    result.queryByTestId("dialog-content")?.getAttribute("data-state"),
    "open",
    "the Dialog stays open",
  );
});

test("[CH-PICK-6] Escape while an IME composition is active does not close the picker (E2, synthetic)", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  const segment = document.querySelector<HTMLElement>('[data-testid="input"] [data-chrono-part]');
  assert.ok(segment);
  segment.focus();
  fireEvent.keyDown(segment, { key: "Escape", isComposing: true, keyCode: 229 });
  await wait();
  assert.equal(isOpen(), true, "Escape during composition is ignored");
  fireEvent.keyDown(document.activeElement ?? document.body, { key: "Escape" });
  await wait();
  assert.equal(isOpen(), false, "a normal Escape still closes it");
});

test("[CH-PICK-7] closed pickers add no document listeners (NP1): Overlay and the engine own them", async () => {
  const added: string[] = [];
  const original = document.addEventListener;
  document.addEventListener = function (type: string, ...rest: unknown[]) {
    added.push(type);
    return (original as (...args: unknown[]) => void).call(document, type, ...rest);
  } as typeof document.addEventListener;
  try {
    render(h("div", null, ...Array.from({ length: 20 }, () => picker())));
    await wait(20);
    assert.deepEqual(added, [], "rendering 20 closed pickers adds no document listener");
  } finally {
    document.addEventListener = original;
  }
});

test("[CH-PICK-5] a picker hosts no calendar drag surface (item 5 does not apply)", async () => {
  render(picker());
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(
    document.querySelectorAll("[data-chrono-event-key][data-editable]").length,
    0,
    "the picker renders read-only panels, not the draggable Calendar",
  );
});

const escapeFromPage = () => fireEvent.keyDown(document.body, { key: "Escape" });
const pressOutside = () =>
  document.body.dispatchEvent(
    new window.PointerEvent("pointerdown", {
      bubbles: true,
      cancelable: true,
      pointerType: "mouse",
      button: 0,
      isPrimary: true,
    }),
  );

function ControlledPicker({ accept, reports }: { accept: boolean; reports: string[] }) {
  const [open, setOpen] = useState(true);
  return h(
    part(DatePicker.Root),
    {
      ...base,
      open,
      onOpenChange: (next: boolean, reason: string) => {
        reports.push(`${next}:${reason}`);
        if (accept) setOpen(next);
      },
    },
    h(part(DatePicker.Input), { "data-testid": "input" }),
    h(part(DatePicker.Trigger), { "data-testid": "trigger" }, "Open"),
    h(part(DatePicker.Content), { "data-testid": "content" }, h(part(DatePicker.Panel))),
  );
}

test("[CH-PICK-1] a controlled picker the app keeps open reports every dismissal and stays intact", async () => {
  const reports: string[] = [];
  render(h(ControlledPicker, { accept: false, reports }));
  await wait();
  const intact = (when: string): void => {
    assert.equal(isOpen(), true, `${when}: data-state stays open`);
    assert.equal(content()?.hasAttribute("data-closed"), false, `${when}: no data-closed`);
    assert.equal(trigger()?.getAttribute("aria-expanded"), "true", `${when}: expanded`);
  };
  for (const [index, dismiss] of [
    escapeFromPage,
    escapeFromPage,
    pressOutside,
    escapeFromPage,
  ].entries()) {
    await act(async () => {
      dismiss();
    });
    await wait();
    assert.equal(reports.length, index + 1, `dismissal ${index + 1} is reported`);
    intact(`after dismissal ${index + 1}`);
  }
  assert.deepEqual(reports, [
    "false:escape",
    "false:escape",
    "false:outside-press",
    "false:escape",
  ]);
});

test("[CH-PICK-1] a controlled picker the app closes unmounts, and can open and dismiss again", async () => {
  const reports: string[] = [];
  render(h(ControlledPicker, { accept: true, reports }));
  await wait();
  await act(async () => {
    escapeFromPage();
  });
  await wait();
  assert.equal(content(), null, "the panel is gone");
  fireEvent.click(need(trigger(), "trigger"));
  await wait();
  assert.equal(isOpen(), true);
  await act(async () => {
    pressOutside();
  });
  await wait();
  assert.equal(content(), null);
  assert.deepEqual(reports, ["false:escape", "true:trigger", "false:outside-press"]);
});
