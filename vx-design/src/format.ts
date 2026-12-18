const LOCALE = "es-MX";
export const NBSP = String.fromCharCode(0xa0); // non-breaking space: a unit never wraps away from its value
const DASH = "—";

/** Number with a decimal point and comma grouping, always `decimals` decimals. */
export function formatNumber(value: number, decimals: number): string {
  return new Intl.NumberFormat(LOCALE, { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(value);
}

/** A measured value: up to 6 significant digits and no trailing zeros, so 1999.9999999999982 reads "2,000". */
export function formatMeasured(value: number): string {
  return new Intl.NumberFormat(LOCALE, { maximumFractionDigits: 20 }).format(Number(value.toPrecision(6)));
}

/**
 * Value followed by its unit; a missing or non-finite value shows a dash, never a bare number.
 * Without `decimals` the value is read as a measured one (see formatMeasured).
 */
export function formatQuantity(value: number | undefined, unit: string, decimals?: number): string {
  if (unit.trim() === "") throw new Error("formatQuantity needs a unit: a value never appears without one");
  let text = DASH;
  if (value !== undefined && Number.isFinite(value)) {
    text = decimals === undefined ? formatMeasured(value) : formatNumber(value, decimals);
  }
  return `${text}${NBSP}${unit}`;
}

/** Long date, for example "19 de octubre de 2026". */
export function formatDate(date: Date, timeZone?: string): string {
  return new Intl.DateTimeFormat(LOCALE, { day: "numeric", month: "long", year: "numeric", timeZone }).format(date);
}

function dateTimeParts(date: Date, timeZone: string | undefined, seconds: boolean) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    ...(seconds ? { second: "2-digit" as const } : {}),
    hourCycle: "h23",
    timeZone,
  }).formatToParts(date);
  return (type: string) => parts.find((p) => p.type === type)?.value ?? "";
}

/** Time of day in 24-hour time, "HH:mm:ss". */
export function formatTime(date: Date, timeZone?: string): string {
  const get = dateTimeParts(date, timeZone, true);
  return `${get("hour")}:${get("minute")}:${get("second")}`;
}

/** Compact date and 24-hour time, "YYYY-MM-DD HH:mm" (with seconds when asked), for logs and tables. */
export function formatDateTime(date: Date, timeZone?: string, seconds = false): string {
  const get = dateTimeParts(date, timeZone, seconds);
  const time = `${get("hour")}:${get("minute")}${seconds ? `:${get("second")}` : ""}`;
  return `${get("year")}-${get("month")}-${get("day")} ${time}`;
}
