<script lang="ts">
import MiniCalendarNavButton from "./mini-calendar-nav-button.svelte";
import type { ButtonProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: ButtonProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<MiniCalendarNavButton kind="next" {...forwarded} />
