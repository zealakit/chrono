<script lang="ts">
import { setContext, tick, untrack } from "svelte";
import {
  PICKER_KEY,
  type PickerConfig,
  type PickerContext,
  type PickerOpenChangeReason,
} from "./picker-context.js";
import type { PickerRootProps } from "./types.js";

/**
 * This component is internal (not exported): `open` may be passed as an
 * explicit `undefined` by the public roots' `bind:open`, which is exactly what
 * `exactOptionalPropertyTypes` forbids on the public `PickerRootProps`. The
 * runtime treats it as "uncontrolled", so only the local type is widened.
 */
type PickerRootInternalProps = {
  [K in keyof PickerRootProps<unknown>]: K extends "open"
    ? boolean | undefined
    : PickerRootProps<unknown>[K];
} & { config: PickerConfig };

let {
  config,
  value = $bindable(),
  defaultValue,
  onValueChange,
  onValueCommit,
  open = $bindable(),
  defaultOpen = false,
  onOpenChange,
  locale,
  timeZone,
  min,
  max,
  disabled,
  readOnly,
  now,
  children,
}: PickerRootInternalProps = $props();

const uid = $props.id();
// Svelte's own id matches between the server render and hydration; an engine counter does not (X11).
const contentId = `${uid}-content`;
const triggerId = `${uid}-trigger`;
let currentValue = $state<unknown>(
  untrack(() => (value !== undefined ? value : (defaultValue ?? null))),
);
let isOpen = $state(untrack(() => (open !== undefined ? open : defaultOpen)));
let mounted = $state(isOpen);
const controlled = untrack(() => open !== undefined);
const canBind = onOpenChange === undefined;
let opener: HTMLElement | null = null;

$effect.pre(() => {
  if (value !== undefined) currentValue = value;
});
$effect.pre(() => {
  if (open !== undefined) isOpen = open;
});
$effect(() => {
  if (isOpen) mounted = true;
});

function setOpen(next: boolean, reason: PickerOpenChangeReason): void {
  if (next === isOpen) return;
  if (next) {
    const active = document.activeElement;
    opener =
      reason === "input-key" && active instanceof HTMLElement
        ? active
        : (document.querySelector<HTMLElement>(
            `[data-chrono-picker="${uid}"][data-chrono-picker-part="trigger"]`,
          ) ?? null);
    mounted = true;
  }
  if (!controlled || canBind) {
    isOpen = next;
    open = next;
  }
  onOpenChange?.(next, reason);
  if (!next && (reason === "commit" || reason === "escape")) {
    const target = opener;
    void tick().then(() => {
      if (target?.isConnected) target.focus();
    });
  }
}

const context: PickerContext = {
  get config() {
    return config;
  },
  uid,
  get value() {
    return currentValue;
  },
  setValue(next) {
    currentValue = next;
    value = next;
    (onValueChange as ((v: unknown) => void) | undefined)?.(next);
  },
  commit(next) {
    (onValueCommit as ((v: unknown) => void) | undefined)?.(next);
    setOpen(false, "commit");
  },
  get open() {
    return isOpen;
  },
  setOpen,
  get shared() {
    const picked: Record<string, unknown> = {};
    const all = { locale, timeZone, min, max, disabled, readOnly, now };
    for (const [key, entry] of Object.entries(all)) {
      if (entry !== undefined) picked[key] = entry;
    }
    return picked;
  },
  get contentId() {
    return contentId;
  },
  get triggerId() {
    return triggerId;
  },
  get mounted() {
    return mounted;
  },
  setMounted(next: boolean) {
    mounted = next;
  },
};
setContext(PICKER_KEY, context);
</script>

{@render children?.()}
