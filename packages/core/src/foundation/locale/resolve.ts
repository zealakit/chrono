/** Internal: locale resolution and a lazy `Intl.DateTimeFormat` cache (plan 03 §3.2). */
const formatters = new Map<string, Intl.DateTimeFormat>();

// Both caches are filled on first use, never at import. A drag asks on every frame, once per
// cell label, and building an `Intl` object each time was most of the cost of a frame.
let runtime: string | undefined;
const canonical = new Map<string, string>();

function runtimeLocale(): string {
  runtime ??= new Intl.DateTimeFormat().resolvedOptions().locale;
  return runtime;
}

/**
 * Canonical BCP 47 tag. `undefined` means the runtime default (D11); SSR apps
 * should pass a locale explicitly because server and browser defaults differ.
 */
export function resolveLocale(locale?: string): string {
  if (locale === undefined || locale === "") {
    return runtimeLocale();
  }
  let resolved = canonical.get(locale);
  if (resolved === undefined) {
    resolved = Intl.getCanonicalLocales(locale)[0] ?? runtimeLocale();
    canonical.set(locale, resolved);
  }
  return resolved;
}

/** Cached formatter. Always Gregorian: Chrono has no other calendars in v1. */
export function getFormatter(
  locale: string | undefined,
  options: Intl.DateTimeFormatOptions,
): Intl.DateTimeFormat {
  const resolved = resolveLocale(locale);
  const key = `${resolved}|${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(resolved, {
      ...options,
      calendar: "gregory",
    });
    formatters.set(key, formatter);
  }
  return formatter;
}
