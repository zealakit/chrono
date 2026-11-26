/**
 * Drop `undefined`-valued keys from a props object (00-foundation-3 §2.3).
 *
 * Overlay's option types are written for `exactOptionalPropertyTypes`: an
 * optional key means "absent", so a picker that forwards `options.offset`
 * (which may be `undefined`) must omit the key instead. Internal to the
 * package; never exported.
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
