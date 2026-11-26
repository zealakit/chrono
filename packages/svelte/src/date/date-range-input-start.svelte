<script lang="ts">
import DateRangeInputField from "./date-range-input-field.svelte";
import type { DateRangeInputFieldProps } from "./types.js";
import { definedProps } from "../shared/defined-props.js";

let { children, ...rest }: DateRangeInputFieldProps = $props();
const forwarded = $derived(definedProps({ children, ...rest }));
</script>

<DateRangeInputField side="start" {...forwarded} />
