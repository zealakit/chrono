/**
 * Drop `undefined`-valued keys from a props object (00-foundation-3 §2.3).
 *
 * Overlay's React props are written for `exactOptionalPropertyTypes`: an
 * optional prop means "absent", so a picker forwarding its own optional props
 * must omit them instead of passing `undefined`. Internal to the package.
 */
type Defined<T extends object> = {
  [K in keyof T as T[K] extends undefined ? never : K]: Exclude<T[K], undefined>;
};

/** A copy of `value` without the keys whose value is `undefined`. */
export function withoutUndefined<T extends object>(value: T): Defined<T> {
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item !== undefined) out[key] = item;
  }
  return out as Defined<T>;
}
