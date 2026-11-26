<script lang="ts">
import TimeRangeInputField from "./time-range-input-field.svelte";
import type { TimeRangeInputFieldProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: TimeRangeInputFieldProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<TimeRangeInputField side="start" {...forwarded} />
