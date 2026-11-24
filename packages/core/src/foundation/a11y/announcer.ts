import { announce as engineAnnounce } from "@zealakit/ui-engine";
import { isBrowser } from "../store/env.js";

/**
 * Announce `message` through a polite live region.
 *
 * Without an element, the engine owns the page-wide live region (created
 * lazily, shared by every engine copy, cleared after 7 s). Passing an app
 * element keeps Chrono's old escape hatch and writes to that element directly;
 * `false` disables announcements. A no-op outside the browser.
 *
 * @param message Text to announce.
 * @param element Optional app-owned live region, or `false` to disable.
 */
export function announce(message: string, element?: HTMLElement | false): void {
  if (element === false || !isBrowser()) {
    return;
  }

  if (element !== undefined) {
    element.textContent = "";
    element.textContent = message;
    return;
  }

  engineAnnounce(message);
}
