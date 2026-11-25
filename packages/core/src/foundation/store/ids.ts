import { createId as engineCreateId } from "@zealakit/ui-engine";

/**
 * Id source for Core-generated nodes (plan 08-1 Step 2, X11).
 *
 * The engine owns the page-wide counter, so every Core copy and every adapter on
 * the page shares one sequence: ids are `zealakit-<prefix>-<n>` and two bundled
 * copies cannot collide. Adapters still pass framework ids (`useId`, `$props.id()`)
 * for SSR; this is the fallback for direct Core use.
 */
export function createId(prefix: string): string {
  return engineCreateId(prefix);
}
