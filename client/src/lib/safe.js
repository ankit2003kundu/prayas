export const UNKNOWN = "UNKNOWN";

export function safeText(value) {
  if (value === null || value === undefined) return UNKNOWN;
  const s = String(value).trim();
  return s.length ? s : UNKNOWN;
}

export function isUnknown(value) {
  return safeText(value) === UNKNOWN;
}
