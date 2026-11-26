/**
 * For `exactOptionalPropertyTypes`: Chrono's state and result objects carry
 * optional keys with the value `undefined`, which their public types declare as
 * "absent or T". `withOptional` returns the object unchanged while still
 * checking every property against `T`: the only thing it forgives is
 * `undefined` on a property that `T` marks optional.
 *
 * `T` comes from where the result is used (`NoInfer` keeps the argument from
 * widening it). Internal; never exported from the package.
 */
type Loose<T> = T extends unknown
  ? { [K in keyof T]: Record<never, never> extends Pick<T, K> ? T[K] | undefined : T[K] }
  : never;

export function withOptional<T extends object>(value: Loose<NoInfer<T>>): T {
  return value as T;
}
