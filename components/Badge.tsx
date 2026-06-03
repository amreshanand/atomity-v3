import React from "react";

type BadgeVariant = "success" | "warn" | "error" | "neutral" | "accent";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  success: "badge--success",
  warn: "badge--warn",
  error: "badge--error",
  neutral: "badge--neutral",
  accent: "badge--accent",
};

export function Badge({ children, variant = "neutral", className = "" }: BadgeProps) {
  return (
    <span className={`badge ${variantStyles[variant]} ${className}`}>
      {children}
      <style jsx>{`
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          padding: 2px 8px;
          border-radius: var(--radius-full);
          font-size: clamp(0.65rem, 1.2vw, 0.75rem);
          font-weight: 600;
          letter-spacing: 0.02em;
          white-space: nowrap;
        }
        .badge--success {
          background: color-mix(in srgb, var(--color-accent-success) 15%, transparent);
          color: var(--color-accent-success);
          border: 1px solid color-mix(in srgb, var(--color-accent-success) 30%, transparent);
        }
        .badge--warn {
          background: color-mix(in srgb, var(--color-accent-warn) 15%, transparent);
          color: var(--color-accent-warn);
          border: 1px solid color-mix(in srgb, var(--color-accent-warn) 30%, transparent);
        }
        .badge--error {
          background: color-mix(in srgb, var(--color-accent-error) 15%, transparent);
          color: var(--color-accent-error);
          border: 1px solid color-mix(in srgb, var(--color-accent-error) 30%, transparent);
        }
        .badge--neutral {
          background: color-mix(in srgb, var(--color-text-muted) 12%, transparent);
          color: var(--color-text-secondary);
          border: 1px solid color-mix(in srgb, var(--color-border-subtle) 60%, transparent);
        }
        .badge--accent {
          background: color-mix(in srgb, var(--color-accent-primary) 15%, transparent);
          color: var(--color-accent-primary);
          border: 1px solid color-mix(in srgb, var(--color-accent-primary) 30%, transparent);
        }
      `}</style>
    </span>
  );
}
