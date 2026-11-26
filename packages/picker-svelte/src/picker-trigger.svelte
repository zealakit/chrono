<script lang="ts">
import { PopoverTrigger } from "@zealakit/overlay-svelte";
import { getContext } from "svelte";
import { PICKER_KEY, type PickerContext } from "./picker-context.js";
import type { PickerTriggerProps } from "./types.js";

let { children, onkeydown, ...rest }: PickerTriggerProps = $props();
const picker = getContext<PickerContext>(PICKER_KEY);
if (!picker) {
  throw new Error(
    "[chrono-picker-svelte] <Trigger> must be used inside the picker Root.",
  );
}

function keydown(event: KeyboardEvent): void {
  (onkeydown as ((e: KeyboardEvent) => void) | undefined)?.(event);
  if (event.defaultPrevented) return;
  if (event.isComposing || event.keyCode === 229) return;
  if (event.key === "Escape" && picker.open) {
    event.preventDefault();
    picker.setOpen(false, "escape");
  }
}
</script>

<PopoverTrigger
  aria-haspopup="dialog"
  aria-label={picker.config.label}
  {...rest}
  onkeydown={keydown}
  data-chrono-picker={picker.uid}
  data-chrono-picker-part="trigger"
>
  {@render children?.()}
</PopoverTrigger>
