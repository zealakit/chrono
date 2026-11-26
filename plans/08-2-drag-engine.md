# Drag on the engine gesture coordinator (08-2)

Status: **done** for Steps 1–4. Release note for the engine peer range change.

## What changed

- **One drag per page comes from the engine.** `calendar/interaction/drag-pointer.ts` no longer
  keeps a page-global `calendar-drag` lock: it claims `@zealakit/ui-engine/internal`'s
  `claimGesture({ kind: "chrono-calendar-drag" })` when the movement threshold is crossed (touch:
  after the 400 ms long press), captures the pointer **after** the claim (E23), and releases the
  claim on drop, cancel, `destroy()` or when the engine prunes a removed calendar (E19). The
  selection pipeline claims too (`kind: "chrono-calendar-selection"`; it starts on the press with
  no threshold today). E25 only reads marks between the pressed element and the calendar root
  (Q10, accepted 2026-11-26): a marked wrapper *around* the calendar is never consulted, and a
  marked element *inside* it with another owner blocks the press.
- **Escape cancels a drag.** While a pointer drag is active, a temporary engine layer
  (`dismiss: { escapeKey: true, outsidePress: false }`) is on top, so the first Escape cancels the
  drag and leaves any popover below it open; a second Escape reaches the popover. Outside presses
  never end a drag.
- **Global state is gone.** `foundation/store/global-state.ts` and its test are deleted; no Chrono
  package keeps page-global state any more.
- **Generic drag mechanics moved into `src/dom/`** (`dom/drag-session.ts`, `dom/auto-scroll.ts`,
  candidates A.4, D35): threshold, long press, claim, capture, Escape layer, one frame loop (move +
  auto-scroll, NP9), click suppression, interaction lock, idempotent cleanup. `drag-pointer.ts` is
  calendar wiring only; the published `createAutoScroll`/`autoScrollSpeed` helpers keep their
  behaviour and stay in the calendar API.

## Release note (drag handles, E25 and E26)

- A press that starts on an element marked `data-zealakit-gesture-handle="<owner>"` **inside** the
  calendar, with an owner other than `chrono`, no longer starts a calendar drag or selection. A
  marked element that wraps the whole calendar is not consulted.
- The resize handle attributes now include `data-zealakit-gesture-handle="chrono"` and
  `draggable="false"`.
- A native `dragstart` during a pointer drag or selection is prevented and cancels it.
- Do not put natively draggable content (for example an image) inside a resize handle: before a
  drag has started, the browser may still start its own drag from it.

## Release note (peer range)

Because `@zealakit/chrono-core` now imports `@zealakit/ui-engine/internal`, every published
adapter (**vanilla, react, vue, svelte**) declares the engine peer as exactly **`1.0.0-beta.1`**
instead of `^1.0.0-beta.1` (X23: during the beta, a package whose built output imports `/internal`
pins the exact version, so a later engine cannot change the coordinator under it). The four picker
packages do not import the engine and keep no engine peer. No version is set here (D23).

## Verification

- `pnpm check` green (core + four adapters + four pickers; `check:deps`, `check:domains`,
  `check:engine-usage`, `check:size` with its binding ceilings; the new `src/dom/` rules are
  enforced by `check:domains`).
- `[CH-DRAG-1…9]` unchanged and green; new `[CH-DRAG-10…15]`, `[§13.2]`, `[E18]`, `[E19]` and
  `[CH-DOM-1…12]` tests. `pnpm check` output and the mutation proofs are in
  `_plans/evidence/08/NFR.md`.
- Every published package was packed after the last source change and its tarball was inspected:
  adapters `peer 1.0.0-beta.1`, no engine/Core in `dependencies`, `dist` imports the engine and
  `/internal` as external peers only; pickers have no engine peer and no engine import in `dist`.
