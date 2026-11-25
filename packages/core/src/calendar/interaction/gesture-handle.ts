/**
 * Gesture-handle priority (E25, plan 08-2 NQ14).
 *
 * A component marks its own drag handle with
 * `data-zealakit-gesture-handle="<owner>"`. A session skips a `pointerdown`
 * whose composed path meets a handle of a **different** owner before the
 * session's own root, so an outer title bar or pane separator wins over the
 * content it contains.
 */

/**
 * Whether `event`'s path reaches another owner's marked handle before `root`.
 *
 * @param event The `pointerdown` event.
 * @param root The session's own root element.
 * @param owner This component's handle name (e.g. `"chrono"`).
 */
export function hasForeignGestureHandle(
  event: PointerEvent,
  root: Element,
  owner: string,
): boolean {
  for (const node of event.composedPath?.() ?? []) {
    if (node === root) break;
    const declared = (node as Element).getAttribute?.("data-zealakit-gesture-handle");
    if (declared && declared !== owner) return true;
  }
  return false;
}
