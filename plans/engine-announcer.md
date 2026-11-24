# Engine announcer adoption

Status: **done**. Phase-2 migration: Chrono stops shipping its own live region.

## Decision

Chrono's `announce(message, element?)` keeps its signature and its app-provided-element escape
hatch (`element: false` still disables it). Without an element it now delegates to
`@zealakit/ui-engine`'s `announce`, which owns the page-wide polite region: lazy creation, CSSOM
hiding, no `role` (the engine's D10), 7 s auto-clear, and clear-then-rewrite for repeats.

## Dependency policy exception

Chrono's `check-deps` previously denied every other Zealakit package and every `link:`/`file:`
path. The engine is unpublished (engine D23), so this plan adds a narrow, documented exception:

- `@zealakit/ui-engine` may be a peer of the four adapters and a linked devDependency of core
  and the adapters.
- Every other rule (no Overlay in core/adapters, no UI/CSS libraries, no other Zealakit packages)
  is unchanged, and pickers do not need the engine.
- The engine stays external in the size gate (peer bytes are not Chrono's).

Remove the link and the exception when the engine is published.

## Verification

Core announcer tests now check the engine contract (attributes, lazy region, next-frame write);
custom-element and disabled paths are unchanged. `pnpm check` is green.
