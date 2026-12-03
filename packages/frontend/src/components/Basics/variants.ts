// Shared, static class maps for the Basics component library. Keep every entry a full,
// literal class string so Tailwind can see it at build time (never build class names at runtime).

export type Size = "sm" | "md"

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger"

type ButtonVariantClasses = {
  enabled: string
  disabled: string
  icon: string
  disabledIcon: string
}

export const buttonVariantClasses: Record<ButtonVariant, ButtonVariantClasses> = {
  primary: {
    enabled: "bg-primary text-ink border border-strong hover:brightness-95",
    disabled: "bg-primary-disabled text-ink-disabled border border-strong",
    icon: "text-on-primary",
    disabledIcon: "text-on-primary",
  },
  secondary: {
    enabled: "bg-surface-warm text-ink border border-strong hover:bg-primary-subtle",
    disabled: "bg-surface-muted text-ink-disabled border border-strong",
    icon: "text-primary-strong",
    disabledIcon: "text-ink-disabled",
  },
  ghost: {
    enabled: "bg-transparent text-ink border border-transparent hover:bg-primary-subtle",
    disabled: "bg-transparent text-ink-disabled border border-transparent",
    icon: "text-primary-strong",
    disabledIcon: "text-ink-disabled",
  },
  danger: {
    enabled: "bg-danger text-on-danger border border-danger hover:brightness-110",
    disabled: "bg-danger-subtle text-ink-disabled border border-danger-border",
    icon: "text-on-danger",
    disabledIcon: "text-ink-disabled",
  },
}

export const buttonSizeClasses: Record<Size, { padding: string; text: string; icon: string }> = {
  sm: { padding: "py-0.5 px-1.5", text: "text-sm", icon: "w-4 h-4" },
  md: { padding: "py-1 px-2", text: "text-base", icon: "w-5.5 h-5.5" },
}

/** Padding/icon size for icon-only buttons (square hit area). */
export const iconButtonSizeClasses: Record<Size, { padding: string; icon: string }> = {
  sm: { padding: "p-0.5", icon: "w-4 h-4" },
  md: { padding: "p-1", icon: "w-6 h-6" },
}

/** Base look shared by text inputs, textareas and selects. */
export const controlClasses =
  "rounded border bg-surface-muted text-ink placeholder:text-ink-muted " +
  "disabled:opacity-50 disabled:cursor-not-allowed focus:outline-2 focus:outline-primary"

export const controlBorderClasses = {
  default: "border-primary",
  error: "border-danger-border",
} as const

export const controlSizeClasses: Record<Size, string> = {
  sm: "px-1.5 py-0.5 text-sm",
  md: "px-2 py-1 text-base",
}

export type Tone = "neutral" | "primary" | "success" | "warning" | "danger"

export const toneBadgeClasses: Record<Tone, string> = {
  neutral: "bg-surface-muted text-ink border-divider",
  primary: "bg-primary-subtle text-ink border-primary",
  success: "bg-success-subtle text-ink border-success",
  warning: "bg-warning-subtle text-ink border-warning",
  danger: "bg-danger-subtle text-danger border-danger-border",
}

export const toneDotClasses: Record<Tone, string> = {
  neutral: "bg-ink-muted",
  primary: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
}
