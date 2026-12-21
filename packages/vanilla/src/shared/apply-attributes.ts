import { type Attributes, normalizeAttributes, splitProperties } from "@zealakit/chrono/foundation";
import { toStyleProperties } from "./style-properties.js";

const stamped = new WeakMap<Element, Set<string>>();
const stampedStyles = new WeakMap<Element, Set<string>>();

/**
 * Stamp a core attribute record onto an element: set what is present, remove
 * what an earlier call set and the record no longer has. `--chrono-*` custom
 * properties are applied via CSSOM (`style.setProperty`) so CSP `style-src`
 * without `'unsafe-inline'` and consumer inline styles are preserved (plan 05 R2).
 * Use it in your own templates: `applyAttributes(cell, calendar.controller.getCellAttributes(day))`.
 */
export function applyAttributes(element: Element, attributes: Attributes): void {
  const { attributes: attrs } = splitProperties(attributes);
  const next: Record<string, string> = normalizeAttributes(attrs);
  const previous = stamped.get(element);
  for (const name of previous ?? []) {
    if (!Object.hasOwn(next, name)) element.removeAttribute(name);
  }
  for (const [name, value] of Object.entries(next)) {
    if (element.getAttribute(name) !== value) element.setAttribute(name, value);
  }
  stamped.set(element, new Set(Object.keys(next)));

  const properties = toStyleProperties(attributes);
  const style = (element as HTMLElement).style;
  if (style) {
    const prevProps = stampedStyles.get(element);
    for (const prop of prevProps ?? []) {
      if (!properties || !Object.hasOwn(properties, prop)) {
        style.removeProperty(prop);
      }
    }
    if (properties) {
      const nextProps = new Set<string>();
      for (const [prop, value] of Object.entries(properties)) {
        if (style.getPropertyValue(prop) !== value) {
          style.setProperty(prop, value);
        }
        nextProps.add(prop);
      }
      stampedStyles.set(element, nextProps);
    } else if (prevProps) {
      stampedStyles.delete(element);
    }
  }
}
