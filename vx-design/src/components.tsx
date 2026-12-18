import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { ICON_PATHS, STATUSES, type StatusKey } from "./status";

// Shared components of the design system (spec 024, ADR 024). They emit the markup of the `vx-` patterns and
// take variants as props: no free `className` or `style`, so a view cannot restyle a shared piece.

type NativeButton = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "style" | "type" | "children" | "disabled"> & {
  /** For menus that close when a click lands outside their trigger. */
  ref?: Ref<HTMLButtonElement>;
};

export interface ButtonProps extends NativeButton {
  /** `secondary` is the default; at most one `primary` per panel. */
  variant?: "secondary" | "primary" | "quiet" | "danger";
  /** `md` is 36 px, `sm` is 32 px; both grow to 44 px on a touch screen. */
  size?: "sm" | "md";
  type?: "button" | "submit";
  disabled?: boolean;
  /** Keeps the label, shows a spinner, announces itself as busy and ignores presses (disabled) until it ends. */
  loading?: boolean;
  children: ReactNode;
}

const VARIANT_CLASS = { secondary: "", primary: " is-primary", quiet: " is-quiet", danger: " is-danger" } as const;

export function Button({ variant = "secondary", size = "md", type = "button", disabled, loading = false, children, ...rest }: ButtonProps) {
  const cls = `vx-button${VARIANT_CLASS[variant]}${size === "sm" ? " is-small" : ""}${loading ? " is-loading" : ""}`;
  return (
    <button {...rest} type={type} className={cls} disabled={disabled || loading} aria-busy={loading || undefined}>
      {loading && <span className="vx-button__spinner" aria-hidden="true" />}
      {children}
    </button>
  );
}

export interface IconButtonProps extends Omit<NativeButton, "aria-label"> {
  /** The accessible name: an icon alone says nothing to a screen reader. */
  label: string;
  size?: "sm" | "md";
  disabled?: boolean;
  children: ReactNode;
}

export function IconButton({ label, size = "md", disabled, children, ...rest }: IconButtonProps) {
  return (
    <button {...rest} type="button" className={`vx-button is-quiet is-icon${size === "sm" ? " is-small" : ""}`} aria-label={label} disabled={disabled}>
      {children}
    </button>
  );
}

/** The status icon of the design system, decorative: the word or message beside it carries the meaning. */
export function StatusIcon({ status }: { status: StatusKey }) {
  return (
    <svg className="vx-status__icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={ICON_PATHS[STATUSES[status].icon]} />
    </svg>
  );
}

/** Icon + word + colour of a status (same in every view). A view may give its own `word` for a state of its own. */
export function StatusBadge({ status, word }: { status: StatusKey; word?: string }) {
  const s = STATUSES[status];
  return (
    <span className={`vx-status ${s.className}`}>
      <StatusIcon status={status} />
      <span className="vx-status__word">{word ?? s.word}</span>
    </span>
  );
}

/** A status badge with a short explanation beside it. */
export function StatusValue({ status, children }: { status: StatusKey; children?: ReactNode }) {
  return (
    <span className="vx-status-value">
      <StatusBadge status={status} />
      {children !== undefined && <span>{children}</span>}
    </span>
  );
}

/** A message about the page or a panel, carrying one status. `role="alert"` only when it needs attention now; with `onDismiss` its icon closes it. */
export function Banner({ status, role, onDismiss, closeLabel = "Cerrar aviso", children }: { status: StatusKey; role?: "alert" | "status"; onDismiss?: () => void; closeLabel?: string; children: ReactNode }) {
  return (
    <div role={role} className={`vx-banner ${STATUSES[status].className}`}>
      {onDismiss ? (
        <button type="button" className="vx-banner__close" aria-label={closeLabel} onClick={onDismiss}>
          <StatusIcon status={status} />
        </button>
      ) : (
        <StatusIcon status={status} />
      )}
      <div className="vx-banner__message">{children}</div>
    </div>
  );
}

/** What is missing, and optionally the next step. */
export function Empty({ title, hint }: { title: string; hint?: string | null }) {
  return (
    <div className="vx-empty">
      <p className="vx-empty__title">{title}</p>
      {hint && <p className="vx-empty__hint">{hint}</p>}
    </div>
  );
}

/** A table that scrolls inside its own labelled region when it is wider than the screen, never the page. */
export function TableWrap({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="vx-table-wrap" role="region" tabIndex={0} aria-label={label}>
      {children}
    </div>
  );
}

/** First control on every page: lets a keyboard user jump past the header. The page's `<main>` needs `id="contenido"`. */
export function SkipLink({ label = "Saltar al contenido" }: { label?: string }) {
  return (
    <a className="vx-skip-link" href="#contenido">
      {label}
    </a>
  );
}
