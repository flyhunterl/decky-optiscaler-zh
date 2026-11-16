import { ZH } from "./zh";

export type Lang = "en" | "zh";

// This fork ships Chinese by default. Strings owned by @decky/ui (Steam's own
// QAM chrome) stay English regardless — this only localizes our own UI text.
let current: Lang = "zh";

export function setLang(l: Lang) {
  current = l;
}

export function getLang(): Lang {
  return current;
}

/**
 * key = the original English string.
 * A missing entry returns the English string unchanged, so an upstream update
 * that adds new wording degrades to English instead of showing blank or throwing.
 */
export function t(key: string, vars?: Record<string, string | number>): string {
  const raw =
    current === "zh" && Object.prototype.hasOwnProperty.call(ZH, key)
      ? (ZH[key] ?? key)
      : key;
  if (!vars) return raw;
  return raw.replace(/\{(\w+)\}/g, (_, k) => {
    const value = Object.prototype.hasOwnProperty.call(vars, k) ? vars[k] : undefined;
    return String(value ?? `{${k}}`);
  });
}
