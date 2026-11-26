/**
 * Drop `undefined`-valued keys from a creation options object
 * (00-foundation-3 §2.3).
 *
 * `exactOptionalPropertyTypes` treats an optional option as "absent", not
 * "present and undefined". Creation paths pass the controller's defaults when a
 * key is absent (`options.x ?? default`), and no creation path tests `"x" in
 * options`, so stripping the key is the same behaviour. Update paths
 * (`controller.setOptions`) are edited separately and keep explicit `undefined`
 * where it means "reset".
 *
 * Internal to the package; never exported.
 */
type Defined<T extends object> = {
  [K in keyof T as T[K] extends undefined ? never : K]: Exclude<T[K], undefined>;
};

/** A copy of `value` without the keys whose value is `undefined`. */
export function definedOptions<T extends object>(value: T): Defined<T> {
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item !== undefined) out[key] = item;
  }
  return out as Defined<T>;
}
