# Pickers on the engine (08-4) — release note

Status: **done for the four published pickers**. All pickers now build on
`@zealakit/ui-engine/floating`; Overlay is no longer a peer, dependency or import.

## All pickers (vanilla, React, Vue, Svelte)

- Install and peers: the matching `@zealakit/chrono-<fw>` and `@zealakit/ui-engine` (peer
  `^1.0.0-beta.1`). No other component package is a peer, dependency or import.
- Public types: picker-owned positioning props (`side`, `align`, `sideOffset`, `alignOffset`,
  `portal`, `className`, `style`, events); vanilla `PickerOptions.placement` is the engine
  `Placement` and `VanillaPicker.controller` is `{ isOpen, open(), close() }`. No Overlay type is
  in the public surface.
- DOM/behaviour (all four): the panel is `position:absolute` with absolute strategy, keeps its
  `id`/`data-state`/`data-open`/`data-closed`/`data-placement`, and the trigger keeps its
  `id`/`aria-controls`/`aria-expanded`/`data-state`. The panel now hides after the exit transition
  instead of immediately, and `defaultOpen` opens synchronously.
- A closed panel is not mounted until the first open (React, Vue and Svelte); vanilla keeps its markup and toggles `hidden`.
- The default gap is 0 px (React/Vue/Svelte pass `offset` explicitly; the engine default would be 4 px).
- Ids: the vanilla picker uses the engine `createId` (`zealakit-picker-N`); React, Vue and Svelte
  use the framework's id (`useId`, `$props.id()`), so server and client ids match (X11). Both
  replace Overlay's id format. The React/Vue/Svelte adapters also unmount the panel after the exit resolves and keep a
  controlled `open` as the app's source of truth.
