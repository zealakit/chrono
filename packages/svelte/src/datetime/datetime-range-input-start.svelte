<script lang="ts">
import DateTimeRangeInputField from "./datetime-range-input-field.svelte";
import type { DateTimeRangeInputFieldProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: DateTimeRangeInputFieldProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<DateTimeRangeInputField side="start" {...forwarded} />
