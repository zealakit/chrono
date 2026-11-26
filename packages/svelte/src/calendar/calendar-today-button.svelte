<script lang="ts">
import CalendarNavButton from "./calendar-nav-button.svelte";
import type { ButtonProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: ButtonProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<CalendarNavButton kind="today" {...forwarded} />
