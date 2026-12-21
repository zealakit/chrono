<script lang="ts">
import { createFloating, resolvePortalTarget, type FloatingHandle } from "@zealakit/ui-engine/floating";
import type { Placement } from "@zealakit/ui-engine/position";
import { getContext, tick, untrack } from "svelte";
import PickerPanel from "./picker-panel.svelte";
import { PICKER_KEY, type PickerContext } from "./picker-context.js";
import type { PickerContentProps } from "./types.js";

let {
  children,
  onkeydown,
  side = "bottom",
  align = "start",
  sideOffset = 0,
  alignOffset,
  portal,
  style,
  ...rest
}: PickerContentProps = $props();
const sideProp = $derived(side as "top" | "right" | "bottom" | "left");
const alignProp = $derived(align as "start" | "center" | "end");
const sideOffsetProp = $derived(sideOffset as number);
const alignOffsetProp = $derived(alignOffset as number | undefined);
const portalProp = $derived(portal as boolean | Element | null | undefined);
const styleProp = $derived(style as string | undefined);
const picker = getContext<PickerContext>(PICKER_KEY);
if (!picker) {
  throw new Error(
    "[chrono-picker-svelte] <Content> must be used inside the picker Root.",
  );
}

let contentElement: HTMLDivElement | null = $state(null);
let originalParent: Node | null = null;
let originalNext: Node | null = null;
let floating: FloatingHandle | null = null;
let placement = $state("");

function targetFor(): HTMLElement | null {
  if (portalProp === false || portalProp === null) return null;
  const candidate = portalProp as unknown;
  if (candidate !== undefined && candidate !== null && candidate !== false && candidate !== true) {
    return candidate as HTMLElement;
  }
  if (typeof document === "undefined") return null;
  const trigger = document.querySelector<HTMLElement>(
    `[data-chrono-picker="${picker.uid}"][data-chrono-picker-part="trigger"]`,
  );
  return trigger ? resolvePortalTarget(trigger) : null;
}

$effect(() => {
  if (contentElement === null) {
    originalParent = null;
    originalNext = null;
  }
});

function movePanel(): void {
  const node = contentElement;
  if (!node) return;
  // Re-parenting a focused node blurs it; the panel may have focused its date
  // cell on mount, so remember it and restore it after the move.
  const rootNode = node.getRootNode();
  const active =
    rootNode && "activeElement" in rootNode
      ? (rootNode as Document | ShadowRoot).activeElement
      : document.activeElement;
  const focusedInside = active instanceof HTMLElement && node.contains(active);
  if (originalParent === null && node.parentNode) {
    originalParent = node.parentNode;
    originalNext = node.nextSibling;
  }
  const target = targetFor();
  if (target) {
    if (node.parentNode !== target) target.appendChild(node);
  } else if (originalParent && node.parentNode !== originalParent) {
    if (originalNext?.parentNode === originalParent) {
      originalParent.insertBefore(node, originalNext);
    } else {
      originalParent.appendChild(node);
    }
  }
  const activeAfter =
    rootNode && "activeElement" in rootNode
      ? (rootNode as Document | ShadowRoot).activeElement
      : document.activeElement;
  if (focusedInside && active.isConnected && activeAfter !== active) {
    active.focus({ preventScroll: true });
  }
}

function syncPlacement(): void {
  if (!contentElement) return;
  const sideValue = contentElement.dataset["side"] ?? sideProp;
  const alignValue = contentElement.dataset["align"] ?? alignProp;
  placement =
    alignValue === undefined || alignValue === "center" ? sideValue : `${sideValue}-${alignValue}`;
  contentElement.dataset["placement"] = placement;
}

const triggerElement = (): HTMLElement | null =>
  document.querySelector<HTMLElement>(
    `[data-chrono-picker="${picker.uid}"][data-chrono-picker-part="trigger"]`,
  );

$effect(() => {
  if (!picker.mounted) return;
  const node = contentElement;
  const trigger = triggerElement();
  if (!node || !trigger) return;
  // Track the positioning props so a change rebuilds the floating layer.
  void side;
  void align;
  void sideOffset;
  void alignOffset;
  void portal;
  let cancelled = false;
  movePanel();
  const instance = createFloating({
    anchor: trigger,
    floating: node,
    placement: (alignProp === "center" ? sideProp : `${sideProp}-${alignProp}`) as Placement,
    offset: { mainAxis: sideOffsetProp, alignmentAxis: alignOffsetProp ?? null },
    // The picker moves the node; the engine must not.
    portal: null,
    inside: (() => {
      const field = document.querySelector<HTMLElement>(
        `[data-chrono-picker="${picker.uid}"][data-chrono-picker-part="field"]`,
      );
      return field ? [field] : [];
    })(),
    strategy: "absolute",
    onOpenChange: (next, reason) => {
      if (cancelled || next || reason === "programmatic") return;
      const mapped =
        reason === "escape-key"
          ? "escape"
          : reason === "outside-press"
            ? "outside-press"
            : "trigger";
      picker.setOpen(false, mapped);
      // Svelte renders after this callback; let the closed state land, restore the
      // layer, then close again so the exit is waited for with the updated DOM.
      void tick().then(() => {
        if (cancelled) return;
        if (picker.open) {
          instance.open();
          return;
        }
        instance.open();
        void tick().then(() => {
          if (cancelled) return;
          void instance.close().then(() => {
            if (cancelled) return;
            if (!picker.open) {
              picker.setMounted(false);
              void tick().then(() => picker.restoreFocusAfterClose());
            }
          });
        });
      });
    },
  });
  floating = instance;
  if (untrack(() => picker.open)) instance.open();
  return () => {
    cancelled = true;
    instance.destroy();
    floating = null;
  };
});

$effect(() => {
  const open = picker.open;
  if (!floating || !contentElement) return;
  if (open) {
    floating.open();
    syncPlacement();
    return;
  }
  if (!floating.isOpen) return;
  const activeFloating = floating;
  let cancelled = false;
  contentElement.dataset["state"] = "closed";
  delete contentElement.dataset["open"];
  contentElement.dataset["closed"] = "";
  void tick().then(() => {
    if (cancelled) return;
    void activeFloating.close().then(() => {
      if (cancelled) return;
      if (!picker.open) {
        picker.setMounted(false);
        void tick().then(() => picker.restoreFocusAfterClose());
      }
    });
  });
  return () => {
    cancelled = true;
  };
});

function keydown(event: KeyboardEvent): void {
  (onkeydown as ((e: KeyboardEvent) => void) | undefined)?.(event);
  if (event.isComposing || event.keyCode === 229) return;
  // Escape is the engine layer's job.
}
</script>

{#if picker.mounted}
  <div
    role="dialog"
    aria-label={picker.config.label}
    {...rest}
    bind:this={contentElement}
    id={picker.contentId}
    data-chrono-picker={picker.uid}
    data-chrono-picker-part="content"
    data-state={picker.open ? "open" : "closed"}
    data-open={picker.open ? "" : undefined}
    data-closed={picker.open ? undefined : ""}
    data-placement={placement}
    style="position:absolute;{styleProp ?? ''}"
    onkeydown={keydown}
  >
    {#if children}
      {@render children()}
    {:else}
      <PickerPanel />
    {/if}
  </div>
{/if}
