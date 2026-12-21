import {
  createFloating,
  resolvePortalTarget,
  type FloatingHandle,
} from "@zealakit/ui-engine/floating";
import type { Placement } from "@zealakit/ui-engine/position";
import {
  type Component,
  type InjectionKey,
  type PropType,
  type Ref,
  defineComponent,
  h,
  inject,
  mergeProps,
  nextTick,
  onBeforeUnmount,
  onUpdated,
  provide,
  ref,
  Teleport,
  useId,
  watch,
} from "vue";

export type PickerOpenChangeReason =
  | "trigger"
  | "input-key"
  | "outside-press"
  | "escape"
  | "commit";

const SHARED_KEYS = ["locale", "timeZone", "min", "max", "disabled", "readOnly", "now"] as const;

type PickerState = {
  value: Ref<unknown>;
  setValue: (value: unknown) => void;
  commit: (value: unknown) => void;
  open: Ref<boolean>;
  setOpen: (open: boolean, reason: PickerOpenChangeReason) => void;
  shared: () => Record<string, unknown>;
  anchor: Ref<HTMLElement | null>;
  trigger: Ref<HTMLElement | null>;
  content: Ref<HTMLElement | null>;
  contentId: string;
  triggerId: string;
  mounted: Ref<boolean>;
  setMounted: (mounted: boolean) => void;
};

const PickerKey: InjectionKey<PickerState> = Symbol("chrono-picker");

function usePicker(part: string): PickerState {
  const state = inject(PickerKey, null);
  if (!state) throw new Error(`[chrono-picker-vue] <${part}> must be used inside the picker Root.`);
  return state;
}

const elementOf = (instance: unknown): HTMLElement | null => {
  const node = (instance as { $el?: unknown } | null)?.$el ?? instance;
  return node instanceof HTMLElement ? node : null;
};

export type PickerConfig = { Input: Component; Panel: Component; label: string };

export function createPicker(config: PickerConfig) {
  const Root = defineComponent({
    name: "PickerRoot",
    inheritAttrs: false,
    props: {
      value: { type: Object as PropType<unknown> },
      defaultValue: { type: null as unknown as PropType<unknown>, default: undefined },
      open: { type: Boolean, default: undefined },
      defaultOpen: { type: Boolean, default: false },
      locale: String,
      timeZone: String,
      min: [String, Number, Object] as PropType<unknown>,
      max: [String, Number, Object] as PropType<unknown>,
      disabled: { type: Boolean, default: undefined },
      readOnly: { type: Boolean, default: undefined },
      now: Number,
    },
    emits: ["update:value", "valueCommit", "update:open", "openChange"],
    setup(props, { slots, attrs, emit }) {
      const innerValue = ref<unknown>(props.defaultValue ?? null);
      const innerOpen = ref(props.defaultOpen);
      const value = ref<unknown>(null) as Ref<unknown>;
      const open = ref(false);
      watch(
        () => [props.value, innerValue.value] as const,
        ([controlled, inner]) => {
          value.value = controlled !== undefined ? controlled : inner;
        },
        { immediate: true },
      );
      watch(
        () => [props.open, innerOpen.value] as const,
        ([controlled, inner]) => {
          open.value = controlled !== undefined ? controlled : inner;
        },
        { immediate: true },
      );
      const anchor = ref<HTMLElement | null>(null);
      const trigger = ref<HTMLElement | null>(null);
      const content = ref<HTMLElement | null>(null);
      const uid = useId();
      const contentId = `${uid}-content`;
      const triggerId = `${contentId}-trigger`;
      const mounted = ref(open.value);
      watch(open, (isOpen) => {
        if (isOpen) mounted.value = true;
      });
      let opener: HTMLElement | null = null;
      let focusTimer: ReturnType<typeof setTimeout> | undefined;
      onBeforeUnmount(() => {
        if (focusTimer !== undefined) {
          clearTimeout(focusTimer);
          focusTimer = undefined;
        }
      });

      const setValue = (next: unknown): void => {
        if (props.value === undefined) innerValue.value = next;
        emit("update:value", next);
      };
      const setOpen = (next: boolean, reason: PickerOpenChangeReason): void => {
        if (next === (props.open ?? innerOpen.value)) return;
        if (next) {
          const rootNode = trigger.value?.getRootNode();
          const active =
            rootNode && "activeElement" in rootNode
              ? (rootNode as Document | ShadowRoot).activeElement
              : document.activeElement;
          opener = reason === "input-key" && active instanceof HTMLElement ? active : trigger.value;
          mounted.value = true;
        }
        if (props.open === undefined) {
          innerOpen.value = next;
          open.value = next;
        }
        emit("update:open", next);
        emit("openChange", next, reason);
        if (!next && (reason === "commit" || reason === "escape")) {
          const target = opener ?? trigger.value;
          if (focusTimer !== undefined) clearTimeout(focusTimer);
          // After the panel's nextTick focus and Vue's flush.
          focusTimer = setTimeout(() => {
            focusTimer = undefined;
            if (!open.value && target?.isConnected) target.focus();
          }, 0);
        }
      };
      const commit = (next: unknown): void => {
        emit("valueCommit", next);
        setOpen(false, "commit");
      };

      provide(PickerKey, {
        value,
        setValue,
        commit,
        open,
        setOpen,
        shared: () => {
          const picked: Record<string, unknown> = {};
          for (const key of SHARED_KEYS) if (props[key] !== undefined) picked[key] = props[key];
          return picked;
        },
        anchor,
        trigger,
        content,
        contentId,
        triggerId,
        mounted,
        setMounted: (next) => (mounted.value = next),
      });

      return () => h("div", mergeProps({ "data-picker-root": "" }, attrs), slots.default?.());
    },
  });

  const Input = defineComponent({
    name: "PickerInput",
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      const picker = usePicker("Input");
      return () =>
        h(
          config.Input,
          mergeProps(picker.shared(), attrs, {
            value: picker.value.value,
            "onUpdate:value": (next: unknown) => picker.setValue(next),
            ref: (instance: unknown) => {
              picker.anchor.value = elementOf(instance);
            },
            onKeydown: (event: KeyboardEvent) => {
              if (event.defaultPrevented || event.isComposing || event.keyCode === 229) return;
              if (event.altKey && event.key === "ArrowDown") {
                event.preventDefault();
                picker.setOpen(true, "input-key");
              }
            },
          }),
          slots,
        );
    },
  });

  const Trigger = defineComponent({
    name: "PickerTrigger",
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      const picker = usePicker("Trigger");
      return () =>
        h(
          "button",
          mergeProps(
            {
              type: "button",
              "aria-haspopup": "dialog",
              "aria-label": config.label,
              "aria-expanded": picker.open.value,
              "aria-controls": picker.open.value ? picker.contentId : undefined,
              "data-state": picker.open.value ? "open" : "closed",
              id: picker.triggerId,
            },
            attrs,
            {
              ref: (instance: unknown) => {
                picker.trigger.value = elementOf(instance);
              },
              onClick: (event: MouseEvent) => {
                if (event.defaultPrevented) return;
                picker.setOpen(!picker.open.value, "trigger");
              },
              onKeydown: () => {
                // The engine layer owns Escape (X36 rule).
              },
            },
          ),
          slots,
        );
    },
  });

  const Panel = defineComponent({
    name: "PickerPanel",
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      const picker = usePicker("Panel");
      return () =>
        h(
          config.Panel,
          mergeProps({ autoFocus: true }, picker.shared(), attrs, {
            value: picker.value.value,
            "onUpdate:value": (next: unknown) => picker.setValue(next),
            onValueCommit: (next: unknown) => picker.commit(next),
          }),
          slots,
        );
    },
  });

  const Content = defineComponent({
    name: "PickerContent",
    inheritAttrs: false,
    setup(_props, { attrs, slots }) {
      const picker = usePicker("Content");
      let floating: FloatingHandle | null = null;
      // `attrs` is read on every use, never captured: these props may change at any time.
      const options = () => ({
        side: (attrs.side as "top" | "right" | "bottom" | "left" | undefined) ?? "bottom",
        align: (attrs.align as "start" | "center" | "end" | undefined) ?? "start",
        sideOffset: attrs.sideOffset as number | undefined,
        alignOffset: attrs.alignOffset as number | undefined,
        portal: attrs.portal as boolean | Element | null | undefined,
      });
      // What the live floating handle was built from.
      let built: { element: HTMLElement; key: string } | null = null;
      const keyOf = (): string => {
        const { side, align, sideOffset, alignOffset } = options();
        return `${side} ${align} ${sideOffset} ${alignOffset}`;
      };

      const cleanup = (): void => {
        floating?.destroy();
        floating = null;
        built = null;
      };
      const create = (): void => {
        if (floating) return;
        const content = picker.content.value;
        const trigger = picker.trigger.value;
        if (!content || !trigger) return;
        const { side, align, sideOffset, alignOffset } = options();
        built = { element: content, key: keyOf() };
        floating = createFloating({
          anchor: trigger,
          floating: content,
          placement: (align === "center" ? side : `${side}-${align}`) as Placement,
          // Always passed: the picker's default gap is 0, the engine's is 4.
          offset: {
            ...(sideOffset === undefined ? {} : { mainAxis: sideOffset }),
            ...(alignOffset === undefined ? {} : { alignmentAxis: alignOffset }),
          },
          portal: null,
          inside: picker.anchor.value ? [picker.anchor.value] : [],
          strategy: "absolute",
          onOpenChange: (next, reason) => {
            if (next || reason === "programmatic") return;
            const mapped =
              reason === "escape-key"
                ? "escape"
                : reason === "outside-press"
                  ? "outside-press"
                  : "trigger";
            picker.setOpen(false, mapped);
            // Vue updates the DOM after the callback, while the engine already waits for the
            // exit. Report, let the closed state render, restore the layer, then close again so
            // the exit is awaited with the updated DOM.
            void nextTick().then(() => {
              if (picker.open.value) {
                floating?.open();
                return;
              }
              floating?.open();
              void nextTick().then(() => {
                void floating?.close().then(() => {
                  if (!picker.open.value) picker.setMounted(false);
                });
              });
            });
          },
        });
        if (picker.open.value) floating.open();
      };

      let unmounted = false;
      let createEpoch = 0;

      watch(
        () => picker.mounted.value,
        (mounted) => {
          createEpoch += 1;
          cleanup();
          if (mounted) {
            const myEpoch = createEpoch;
            void nextTick().then(() => {
              if (!unmounted && myEpoch === createEpoch && picker.mounted.value) {
                create();
              }
            });
          }
        },
        { immediate: true },
      );
      watch(
        () => picker.open.value,
        (isOpen) => {
          if (isOpen) {
            mountedWatch();
            floating?.open();
            syncPlacement();
            return;
          }
          if (floating?.isOpen) {
            const myEpoch = createEpoch;
            const content = picker.content.value;
            if (content) {
              content.dataset["state"] = "closed";
              delete content.dataset["open"];
              content.dataset["closed"] = "";
            }
            void floating.close().then(() => {
              if (!unmounted && myEpoch === createEpoch && !picker.open.value) {
                picker.setMounted(false);
              }
            });
          }
        },
        { flush: "post" },
      );
      onBeforeUnmount(() => {
        unmounted = true;
        createEpoch += 1;
        cleanup();
      });
      const mountedWatch = (): void => {
        if (!floating) create();
      };
      const syncPlacement = (): void => {
        const content = picker.content.value;
        if (!content) return;
        const sideValue = content.dataset["side"] ?? options().side;
        const alignValue = content.dataset["align"] ?? options().align;
        content.dataset["placement"] =
          alignValue === undefined || alignValue === "center"
            ? sideValue
            : `${sideValue}-${alignValue}`;
      };
      onBeforeUnmount(cleanup);
      // A changed prop re-renders the panel; rebuild the positioning if it no longer matches.
      onUpdated(() => {
        const content = picker.content.value;
        if (!built || !content) return;
        if (built.element === content && built.key === keyOf()) return;
        cleanup();
        create();
        syncPlacement();
      });

      return () => {
        if (!picker.mounted.value) return null;
        const {
          side: _s,
          align: _a,
          sideOffset: _so,
          alignOffset: _ao,
          portal: _p,
          style,
          ...rest
        } = attrs;
        void _s;
        void _a;
        void _so;
        void _ao;
        const { portal } = options();
        const target =
          portal === false || portal === null
            ? null
            : portal instanceof Element
              ? portal
              : typeof document === "undefined" || picker.trigger.value === null
                ? null
                : resolvePortalTarget(picker.trigger.value);
        const panel = h(
          "div",
          mergeProps(rest, {
            role: "dialog",
            "aria-label": config.label,
            id: picker.contentId,
            "data-state": picker.open.value ? "open" : "closed",
            "data-open": picker.open.value ? "" : undefined,
            "data-closed": picker.open.value ? undefined : "",
            style: { position: "absolute", ...(style as Record<string, string> | undefined) },
            ref: (instance: unknown) => {
              picker.content.value = elementOf(instance);
            },
            onKeydown: () => {
              // Escape and outside press are the engine layer's job (X36 rule).
            },
          }),
          slots.default?.(),
        );
        // Always a Teleport, disabled for in place: switching never recreates the panel.
        return h(Teleport, { to: target ?? "body", disabled: target === null }, [panel]);
      };
    },
  });

  return { Root, Input, Trigger, Content, Panel };
}
