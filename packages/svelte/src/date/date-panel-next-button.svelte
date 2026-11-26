<script lang="ts">
import DatePanelNavButton from "./date-panel-nav-button.svelte";
import type { DateButtonProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: DateButtonProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<DatePanelNavButton kind="next" {...forwarded} />
