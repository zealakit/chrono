import { resolveLocale, setBounded } from "./resolve.js";

type TextLocale = Intl.Locale & {
  getTextInfo?: () => { direction: string };
  textInfo?: { direction: string };
};

const RTL_SCRIPTS = new Set([
  "Arab",
  "Hebr",
  "Thaa",
  "Syrc",
  "Nkoo",
  "Adlm",
  "Rohg",
  "Mand",
  "Samr",
]);
const RTL_LANGUAGES = new Set(["ar", "he", "fa", "ur", "ps", "sd", "ug", "yi", "dv", "ckb", "ku"]);
const directionCache = new Map<string, "ltr" | "rtl">();

export function getTextDirection(locale?: string): "ltr" | "rtl" {
  const resolved = resolveLocale(locale);
  const cached = directionCache.get(resolved);
  if (cached !== undefined) {
    return cached;
  }
  const parsed = new Intl.Locale(resolved) as TextLocale;
  const direction = parsed.getTextInfo?.().direction ?? parsed.textInfo?.direction;
  let result: "ltr" | "rtl";
  if (direction === "rtl" || direction === "ltr") {
    result = direction;
  } else {
    const script = parsed.script ?? parsed.maximize().script;
    result = script
      ? RTL_SCRIPTS.has(script)
        ? "rtl"
        : "ltr"
      : RTL_LANGUAGES.has(parsed.language)
        ? "rtl"
        : "ltr";
  }
  setBounded(directionCache, resolved, result);
  return result;
}
