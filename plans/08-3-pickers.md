# Pickers on the engine-based Overlay (08-3)

Status: **in progress** (Steps 1–3 done; open rows under Verification; Step 4 evidence in `_plans/evidence/G1.md`). Release note for the picker
requirement and the IME fix.

## What changed

- **Development link (X3).** The four `@zealakit/chrono-picker-<fw>` packages point their Overlay
  devDependency at the local pilot (`link:../../../overlay/packages/<fw>`). Their peers are
  unchanged: `@zealakit/chrono-<fw>` and `@zealakit/overlay-<fw>` (the picker never declares or
  imports the engine itself).
- **A picker app installs the engine once.** `@zealakit/chrono-<fw>` and `@zealakit/overlay-<fw>`
  both peer-depend on `@zealakit/ui-engine`, so the app installs it alongside the picker; the
  README install lines list it.
- **Escape (behaviour change).** All four pickers now let Overlay dismiss them on Escape
  (`dismissOnEscape` is **on**; before, it was off). Escape now closes an open picker from its
  trigger, its field, its panel, or anywhere else on the page while the picker is the top layer,
  and `onOpenChange` reports `"escape"`. A range preview still takes the first Escape.
- **IME Escape (behaviour fix).** `Escape` during an IME composition no longer closes a picker
  (engine E2). Regression tests: `[CH-PICK-6]` in every picker package.
- **Vue, controlled `open`.** A picker the app opens closes again from its trigger and from Escape.
- No public API, ARIA or DOM change.

## Release note (cumulative, unreleased)

- Generated ids come from the engine `createId` (`zealakit-<prefix>-N`, 08-1).
- Calendar drag runs on the engine gesture coordinator; one drag per page; Escape cancels a drag
  before any popover below it closes (08-2).
- Pickers require Overlay on the engine build (the Overlay release that peers
  `@zealakit/ui-engine`); the engine peer range follows Overlay's engine release.

## Verification

`pnpm check` and `pnpm readme:check` green in `chrono`. `[CH-PICK-1…7]` per picker: items 3 and 5
do not apply (one popover; no calendar drag surface); item 4 is covered for vanilla, React and Vue,
and open for Svelte; item 7
is open for Svelte (closed picker adds document listeners through the Svelte input). NQ10 browser
harness `_plans/evidence/08/browser-picker.mjs` ran item 1 on Chromium/Firefox/WebKit: 48/48 checks
pass (the earlier WebKit+Svelte focus failure was the Svelte picker reporting `"trigger"` for the
engine's `"escape-key"`, so it did not restore focus). Item 4 is not run in a browser (the examples
have no Dialog).
