"use client";
// `createPicker` runs once at module load (see pickers.ts), never during render, so each part keeps a stable identity.

/* oxlint-disable react-hooks/exhaustive-deps -- the context refs are stable and the panel effect reads them on purpose. */
/* oxlint-disable jsx-a11y/prefer-tag-over-role, jsx-a11y/no-noninteractive-element-interactions -- the panel must stay a div with role="dialog" for the picker DOM contract. */

import {
  type FloatingHandle,
  createFloating,
  resolvePortalTarget,
} from "@zealakit/ui-engine/floating";
import type { Placement } from "@zealakit/ui-engine/position";
import { createPortal, flushSync } from "react-dom";
import {
  type ButtonHTMLAttributes,
  type ComponentType,
  type ForwardRefExoticComponent,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefAttributes,
  createContext,
  useId,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

/** Why a picker opened or closed (plan 14 P9, P11, P13). */
export type PickerOpenChangeReason =
  | "trigger"
  | "input-key"
  | "outside-press"
  | "escape"
  | "commit";

/** Options passed to both the input and the panel when set on the root. */
export type PickerSharedOptions = {
  locale?: string;
  timeZone?: string;
  min?: unknown;
  max?: unknown;
  disabled?: boolean;
  readOnly?: boolean;
  now?: number;
};

const SHARED_KEYS = ["locale", "timeZone", "min", "max", "disabled", "readOnly", "now"] as const;

/** Props every picker root takes: the value and open state, plus the shared options. */
export type PickerRootProps<V> = PickerSharedOptions & {
  value?: V;
  defaultValue?: V;
  onValueChange?: (value: V) => void;
  /** Fires when a choice is complete (the popup closes right after). */
  onValueCommit?: (value: V) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean, reason: PickerOpenChangeReason) => void;
  children?: ReactNode;
};

export type PickerTriggerProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  "data-testid"?: string;
};

export type PickerContentProps = Omit<HTMLAttributes<HTMLDivElement>, "role"> & {
  children?: ReactNode;
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
  portal?: boolean | Element | null;
};

type PickerContextValue = {
  value: unknown;
  setValue: (value: unknown) => void;
  commit: (value: unknown) => void;
  open: boolean;
  openRef: { current: boolean };
  setOpen: (open: boolean, reason: PickerOpenChangeReason) => void;
  shared: Record<string, unknown>;
  anchor: HTMLElement | null;
  setAnchor: (element: HTMLElement | null) => void;
  triggerRef: { current: HTMLElement | null };
  contentRef: { current: HTMLElement | null };
  openerRef: { current: HTMLElement | null };
  contentId: string;
  triggerId: string;
  mounted: boolean;
  setMounted: (mounted: boolean) => void;
};

const PickerContext = createContext<PickerContextValue | null>(null);

function usePicker(part: string): PickerContextValue {
  const value = useContext(PickerContext);
  if (!value) {
    throw new Error(`[chrono-picker-react] <${part}> must be used inside the picker Root.`);
  }
  return value;
}

type Ref<T> = ((value: T | null) => void) | { current: T | null } | null | undefined;

function assign<T>(ref: Ref<T>, value: T | null): void {
  if (typeof ref === "function") ref(value);
  else if (ref) ref.current = value;
}

const composeRefs =
  <T,>(...refs: Ref<T>[]) =>
  (value: T | null): void => {
    for (const ref of refs) assign(ref, value);
  };

function useControllable<T>(
  controlled: T | undefined,
  initial: T | undefined,
  onChange: ((value: T) => void) | undefined,
): [T | undefined, (value: T) => void] {
  const [inner, setInner] = useState<T | undefined>(initial);
  const isControlled = controlled !== undefined;
  const current = isControlled ? controlled : inner;
  const set = useCallback(
    (next: T) => {
      if (!isControlled) setInner(next);
      onChange?.(next);
    },
    [isControlled, onChange],
  );
  return [current, set];
}

type PartConfig<InputP, PanelP> = {
  Input: ComponentType<InputP & RefAttributes<HTMLElement>>;
  Panel: ComponentType<PanelP & RefAttributes<HTMLElement>>;
  /** The popup's accessible name (plan 14 P12). */
  label: string;
};

type InputPartProps<InputP> = Omit<InputP, "value" | "defaultValue">;
type PanelPartProps<PanelP> = Omit<PanelP, "value" | "defaultValue">;

/** The five parts of one picker (plan 14 P8). */
export type PickerParts<V, InputP, PanelP> = {
  Root: (props: PickerRootProps<V>) => ReactNode;
  Input: ForwardRefExoticComponent<InputPartProps<InputP> & RefAttributes<HTMLElement>>;
  Trigger: ForwardRefExoticComponent<PickerTriggerProps & RefAttributes<HTMLButtonElement>>;
  Content: ForwardRefExoticComponent<PickerContentProps & RefAttributes<HTMLDivElement>>;
  Panel: ForwardRefExoticComponent<PanelPartProps<PanelP> & RefAttributes<HTMLElement>>;
};

/**
 * Build the compound picker for one Chrono Input and Panel pair. State lives in
 * the root; the parts only read it, so any part can be swapped or restyled.
 * The engine's `createFloating` supplies layering and positioning; the picker
 * owns showing/hiding, ARIA, ids and the focus return (08-4).
 */
export function createPicker<V, InputP extends object, PanelP extends object>(
  config: PartConfig<InputP, PanelP>,
): PickerParts<V, InputP, PanelP> {
  const InputPart = config.Input as ComponentType<Record<string, unknown>>;
  const PanelPart = config.Panel as ComponentType<Record<string, unknown>>;

  function Root(props: PickerRootProps<V>): ReactNode {
    const {
      value: valueProp,
      defaultValue,
      onValueChange,
      onValueCommit,
      open: openProp,
      defaultOpen,
      onOpenChange,
      children,
    } = props;
    const [value, setValue] = useControllable<V | null>(
      valueProp as V | null | undefined,
      (defaultValue ?? null) as V | null,
      onValueChange as ((value: V | null) => void) | undefined,
    );
    const [open, setOpenState] = useControllable<boolean>(
      openProp,
      defaultOpen ?? false,
      undefined,
    );
    const [anchor, setAnchor] = useState<HTMLElement | null>(null);
    const uid = useId();
    const contentId = `${uid}-content`;
    const triggerId = `${uid}-trigger`;
    const [mounted, setMounted] = useState(open ?? false);
    const triggerRef = useRef<HTMLElement | null>(null);
    const contentRef = useRef<HTMLElement | null>(null);
    const openerRef = useRef<HTMLElement | null>(null);
    const openRef = useRef(open ?? false);
    openRef.current = open ?? false;

    const { locale, timeZone, min, max, disabled, readOnly, now } = props;
    const shared = useMemo(() => {
      const all: Record<string, unknown> = { locale, timeZone, min, max, disabled, readOnly, now };
      const picked: Record<string, unknown> = {};
      for (const key of SHARED_KEYS) if (all[key] !== undefined) picked[key] = all[key];
      return picked;
    }, [locale, timeZone, min, max, disabled, readOnly, now]);

    const isOpen = open ?? false;
    // The panel stays mounted from the first open until its exit ends, however it was opened.
    if (isOpen && !mounted) setMounted(true);
    const isControlled = openProp !== undefined;

    const setOpen = useCallback(
      (next: boolean, reason: PickerOpenChangeReason) => {
        if (next === openRef.current) return;
        // Controlled: the prop is the only truth, so a refused change is reported again.
        if (!isControlled) openRef.current = next;
        if (next) {
          const rootNode = triggerRef.current?.getRootNode();
          const active =
            rootNode && "activeElement" in rootNode
              ? (rootNode as Document | ShadowRoot).activeElement
              : document.activeElement;
          openerRef.current =
            reason === "input-key" && active instanceof HTMLElement ? active : triggerRef.current;
        }
        setOpenState(next);
        onOpenChange?.(next, reason);
        if (!next && (reason === "commit" || reason === "escape")) {
          const target = openerRef.current ?? triggerRef.current;
          queueMicrotask(() => {
            if (!openRef.current && target?.isConnected) target.focus();
          });
        }
      },
      [isControlled, onOpenChange, setOpenState],
    );

    const commit = useCallback(
      (next: unknown) => {
        onValueCommit?.(next as V);
        setOpen(false, "commit");
      },
      [onValueCommit, setOpen],
    );

    const context = useMemo<PickerContextValue>(
      () => ({
        value,
        setValue: setValue as (value: unknown) => void,
        commit,
        open: isOpen,
        openRef,
        setOpen,
        shared,
        anchor,
        setAnchor,
        triggerRef,
        contentRef,
        openerRef,
        contentId,
        triggerId,
        mounted: mounted || isOpen,
        setMounted,
      }),
      [value, setValue, commit, isOpen, setOpen, shared, anchor, contentId, triggerId, mounted],
    );

    return <PickerContext.Provider value={context}>{children}</PickerContext.Provider>;
  }

  const Input = forwardRef<HTMLElement, Record<string, unknown>>(function PickerInput(props, ref) {
    const picker = usePicker("Input");
    const { onKeyDown, onValueChange, ...rest } = props as {
      onKeyDown?: (event: ReactKeyboardEvent<HTMLElement>) => void;
      onValueChange?: (value: unknown) => void;
    } & Record<string, unknown>;
    return (
      <InputPart
        {...picker.shared}
        {...rest}
        ref={composeRefs(ref as Ref<HTMLElement>, picker.setAnchor)}
        value={picker.value}
        onValueChange={(next: unknown) => {
          picker.setValue(next);
          onValueChange?.(next);
        }}
        onKeyDown={(event: ReactKeyboardEvent<HTMLElement>) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
          if (event.altKey && event.key === "ArrowDown") {
            event.preventDefault();
            picker.setOpen(true, "input-key");
          } else if (event.key === "Escape" && picker.open) {
            event.preventDefault();
            picker.setOpen(false, "escape");
          }
        }}
      />
    );
  });

  const Trigger = forwardRef<HTMLButtonElement, PickerTriggerProps>(function PickerTrigger(
    { onClick, onKeyDown, id, children, ...props },
    ref,
  ) {
    const picker = usePicker("Trigger");
    return (
      <button
        type="button"
        {...props}
        id={id ?? picker.triggerId}
        aria-haspopup="dialog"
        aria-label={props["aria-label"] ?? config.label}
        aria-expanded={picker.open}
        aria-controls={picker.open ? picker.contentId : undefined}
        ref={composeRefs(
          ref as Ref<HTMLButtonElement>,
          picker.triggerRef as Ref<HTMLButtonElement>,
        )}
        onClick={(event) => {
          onClick?.(event);
          if (event.defaultPrevented) return;
          picker.setOpen(!picker.openRef.current, "trigger");
        }}
        onKeyDown={(event: ReactKeyboardEvent<HTMLButtonElement>) => {
          onKeyDown?.(event);
          if (event.defaultPrevented) return;
          if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
          if (event.key === "Escape" && picker.open) {
            event.preventDefault();
            picker.setOpen(false, "escape");
          }
        }}
      >
        {children}
      </button>
    );
  });

  const Content = forwardRef<HTMLDivElement, PickerContentProps>(function PickerContent(
    {
      children,
      onKeyDown,
      side = "bottom",
      align = "start",
      sideOffset,
      alignOffset,
      portal,
      className,
      style,
      ...rest
    },
    ref,
  ) {
    const picker = usePicker("Content");
    const floatingRef = useRef<FloatingHandle | null>(null);
    const trigger = picker.triggerRef.current;
    const target =
      portal === false || portal === null
        ? null
        : portal instanceof Element
          ? portal
          : typeof document === "undefined" || trigger === null
            ? null
            : resolvePortalTarget(trigger);

    useEffect(() => {
      if (!picker.mounted) return;
      const content = picker.contentRef.current;
      const anchor = picker.triggerRef.current;
      if (!content || !anchor) return;
      let cancelled = false;
      const floating: FloatingHandle = createFloating({
        anchor,
        floating: content,
        placement: (align === "center" ? side : `${side}-${align}`) as Placement,
        // Always passed: the picker's default gap is 0, the engine's is 4.
        offset: {
          ...(sideOffset === undefined ? {} : { mainAxis: sideOffset }),
          ...(alignOffset === undefined ? {} : { alignmentAxis: alignOffset }),
        },
        // The panel is rendered by React into `target`; the engine must not move it.
        portal: null,
        inside: picker.anchor ? [picker.anchor] : [],
        strategy: "absolute",
        onOpenChange: (next, reason) => {
          // A `"programmatic"` close is the effect below following the picker's own state.
          if (cancelled || next || reason === "programmatic") return;
          const mapped =
            reason === "escape-key"
              ? "escape"
              : reason === "outside-press"
                ? "outside-press"
                : "trigger";
          // Report and render at once: a controlled app decides whether the picker stays, and
          // the closed state must be in the DOM before the engine looks for an exit animation.
          flushSync(() => picker.setOpen(false, mapped));
          if (picker.openRef.current) {
            // Kept open: restore the layer the dismissal released.
            floating.open();
            return;
          }
          void floating.close().then(() => {
            if (!cancelled && !picker.openRef.current) picker.setMounted(false);
          });
        },
      });
      floatingRef.current = floating;
      if (picker.openRef.current) floating.open();
      return () => {
        cancelled = true;
        floating.destroy();
        floatingRef.current = null;
      };
    }, [picker.mounted, picker.anchor, target, side, align, sideOffset, alignOffset]);

    useEffect(() => {
      const floating = floatingRef.current;
      if (!floating) return;
      if (picker.open) {
        floating.open();
        return;
      }
      // Unmount only after the exit; `close()` returns the pending one if already closing.
      void floating.close().then(() => {
        if (!picker.openRef.current) picker.setMounted(false);
      });
    }, [picker.open]);

    if (!picker.mounted) return null;
    const panel = (
      <div
        role="dialog"
        aria-label={config.label}
        {...rest}
        ref={composeRefs(ref as Ref<HTMLDivElement>, picker.contentRef as Ref<HTMLDivElement>)}
        id={picker.contentId}
        className={className}
        data-state={picker.open ? "open" : "closed"}
        data-open={picker.open ? "" : undefined}
        data-closed={picker.open ? undefined : ""}
        style={{ position: "absolute", ...style }}
        onKeyDown={(event: ReactKeyboardEvent<HTMLDivElement>) => {
          onKeyDown?.(event);
          if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229) return;
          if (event.key === "Escape" && !event.defaultPrevented) {
            event.preventDefault();
            picker.setOpen(false, "escape");
          }
        }}
      >
        {children ?? <Panel />}
      </div>
    );
    return target ? createPortal(panel, target) : panel;
  });

  const Panel = forwardRef<HTMLElement, Record<string, unknown>>(function PickerPanel(props, ref) {
    const picker = usePicker("Panel");
    const { onValueChange, onValueCommit, ...rest } = props as {
      onValueChange?: (value: unknown) => void;
      onValueCommit?: (value: unknown) => void;
    } & Record<string, unknown>;
    return (
      <PanelPart
        // oxlint-disable-next-line jsx-a11y/no-autofocus -- a component prop forwarded to the panel input.
        autoFocus
        {...picker.shared}
        {...rest}
        ref={ref as Ref<HTMLElement>}
        value={picker.value}
        onValueChange={(next: unknown) => {
          picker.setValue(next);
          onValueChange?.(next);
        }}
        onValueCommit={(next: unknown) => {
          picker.commit(next);
          onValueCommit?.(next);
        }}
      />
    );
  });

  return { Root, Input, Trigger, Content, Panel };
}
