# Pickers on the engine-based Overlay (08-3)

Status: **done** (Steps 1–3; Step 4 evidence in `_plans/evidence/G1.md`). Release note for the picker
requirement and the IME fix.

## What changed

- **Development link (X3).** The four `@zealakit/chrono-picker-<fw>` packages point their Overlay
  devDependency at the local pilot (`link:../../../overlay/packages/<fw>`). Their peers are
  unchanged: `@zealakit/chrono-<fw>` and `@zealakit/overlay-<fw>` (the picker never declares or
  imports the engine itself).
- **A picker app installs the engine once.** `@zealakit/chrono-<fw>` and `@zealakit/overlay-<fw>`
  both peer-depend on `@zealakit/ui-engine`, so the app installs it alongside the picker; the
  README install lines list it.
- **IME Escape (behaviour fix).** `Escape` during an IME composition no longer closes a picker.
  The pickers own Escape (`dismissOnEscape` is off), and their field/content key handlers now
  ignore `isComposing`/`keyCode 229` events, matching engine E2. Regression tests:
  `[CH-PICK-6]` in every picker package. No public API, ARIA or DOM change.

## Release note (cumulative, unreleased)

- Generated ids come from the engine `createId` (`zealakit-<prefix>-N`, 08-1).
- Calendar drag runs on the engine gesture coordinator; one drag per page; Escape cancels a drag
  before any popover below it closes (08-2).
- Pickers require Overlay on the engine build (the Overlay release that peers
  `@zealakit/ui-engine`); the engine peer range follows Overlay's engine release.

## Verification

`pnpm check` and `pnpm readme:check` green in `chrono`. `[CH-PICK-1…7]` per picker: items 3 and 5
do not apply (one popover; no calendar drag surface); item 4 is covered for vanilla/React and open
for Vue/Svelte (the happy-dom Dialog mount hangs, recorded in `_plans/evidence/08/NFR.md`); item 7
is open for Svelte (closed picker adds document listeners through the Svelte input). NQ10 browser
harness `_plans/evidence/08/browser-picker.mjs` ran item 1 on Chromium/Firefox/WebKit: 47/48 checks
pass; WebKit+Svelte does not return focus to the field after Escape (reported, overlay source not
changed). Item 4 is not run in a browser (the examples have no Dialog).
