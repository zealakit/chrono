/**
 * Props with every `undefined` value removed (00-foundation-3 §2.3).
 *
 * `exactOptionalPropertyTypes` treats an optional prop/option as "absent", not
 * "present and undefined". Svelte gives a component prop its default when the
 * value is `undefined`, and the controller creation paths read their defaults
 * with `??`, so stripping the key is the same behaviour there. Update paths keep
 * explicit `undefined` (`as never` at the call site) where it means "reset".
 *
 * Internal to the package; never exported.
 */
type Defined<T extends object> = {
  [K in keyof T as T[K] extends undefined ? never : K]: Exclude<T[K], undefined>;
};

/** A copy of `value` without the keys whose value is `undefined`. */
export function definedProps<T extends object>(value: T): Defined<T> {
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(value)) {
    if (item !== undefined) out[key] = item;
  }
  return out as Defined<T>;
}
