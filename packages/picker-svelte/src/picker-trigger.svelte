<script lang="ts">
import { getContext } from "svelte";
import { PICKER_KEY, type PickerContext } from "./picker-context.js";
import type { PickerTriggerProps } from "./types.js";

let { children, ...rest }: PickerTriggerProps = $props();
const picker = getContext<PickerContext>(PICKER_KEY);
if (!picker) {
  throw new Error(
    "[chrono-picker-svelte] <Trigger> must be used inside the picker Root.",
  );
}

function keydown(event: KeyboardEvent): void {
  if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
  // Escape is the engine layer's job; the field/panel keep only their own keys.
}
</script>

<button
  type="button"
  aria-haspopup="dialog"
  aria-label={picker.config.label}
  aria-expanded={picker.open}
  aria-controls={picker.open ? picker.contentId : undefined}
  data-state={picker.open ? "open" : "closed"}
  {...rest}
  id={picker.triggerId}
  data-chrono-picker={picker.uid}
  data-chrono-picker-part="trigger"
  onclick={(event: MouseEvent) => {
    if (event.defaultPrevented) return;
    picker.setOpen(!picker.open, "trigger");
  }}
  onkeydown={keydown}
>
  {@render children?.()}
</button>
