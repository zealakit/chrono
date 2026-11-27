# Changelog

Versions are chosen by the maintainer at release time; no agent publishes or bumps (D23). This
file records what changed while the branch runs against the local `@zealakit/ui-engine`
`1.0.0-beta.1`.

## Unreleased (engine)

### Breaking

- **The pickers no longer use or require `@zealakit/overlay-*`.** They float on
  `@zealakit/ui-engine/floating`; the prop types are chrono's own (`PickerTriggerProps`,
  `PickerContentProps`), the vanilla picker's `controller` is `{ isOpen, open(), close() }`, and
  `placement` is the engine's `Placement`. Generated ids are `zealakit-picker-N` or the framework's
  `useId`; a closed panel is not in the DOM until first opened (React, Vue and Svelte; the vanilla
  markup keeps a hidden panel); the default gap between trigger and panel is 0.
- **`@zealakit/ui-engine@1.0.0-beta.1` is a required peer** for the adapters: exactly
  `1.0.0-beta.1` for the calendar adapters (they use `/internal`), `^1.0.0-beta.1` for the pickers.

### Added

- Date, time, date-time and range pickers for Vanilla, React, Vue and Svelte
  (`@zealakit/chrono-picker-<fw>`). The design is in `plans/08-4-picker-engine.md`.

### Fixed

- Calendar dragging no longer produces long animation frames (the drag preview is reused instead of
  rebuilt on every frame).
- The Vue and Svelte pickers return focus correctly: the Vue picker restores focus after the
  panel's own post-commit focus update, and the Svelte picker keeps focus when its content moves to
  the portal and restores it after the panel unmounts.

### Internal

- Every framework example also shows the date and date-range pickers from
  `@zealakit/chrono-picker-<fw>`.
