<script lang="ts">
import TimeRangePanelSet from "./time-range-panel-set.svelte";
import type { TimeRangePanelSetProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: TimeRangePanelSetProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<TimeRangePanelSet side="start" {...forwarded} />
