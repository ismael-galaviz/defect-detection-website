export type StatusKey = "ok" | "warning" | "error" | "info" | "unknown";

export interface Status {
  key: StatusKey;
  /** Spanish word shown next to the icon. */
  word: string;
  /** Icon name, a key of ICON_PATHS. */
  icon: string;
  className: string;
}

const make = (key: StatusKey, word: string, icon: string): Status => ({ key, word, icon, className: `vx-status-${key}` });

export const STATUSES: Record<StatusKey, Status> = {
  ok: make("ok", "Correcto", "check"),
  warning: make("warning", "Atención", "triangle"),
  error: make("error", "Error", "cross"),
  info: make("info", "Información", "info"),
  unknown: make("unknown", "Desconocido", "question"),
};

/** Path data on a 24-unit square, drawn with a 2-unit stroke and no fill. */
export const ICON_PATHS: Record<string, string> = {
  check: "M5 13l4 4L19 7",
  triangle: "M12 4l9 16H3zM12 10v4M12 17v.01",
  cross: "M6 6l12 12M18 6L6 18",
  info: "M12 11v6M12 7v.01",
  question: "M9.5 9a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 4M12 17v.01",
};

/** The status for a key, or `unknown` for anything that is not one of the five. */
export function statusOf(key: string | undefined): Status {
  return key !== undefined && key in STATUSES ? STATUSES[key as StatusKey] : STATUSES.unknown;
}
