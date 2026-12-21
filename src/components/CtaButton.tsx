import { Link, type LinkProps } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "solid" | "outline" | "ghost" | "light" | "outline-light";
type Size = "sm" | "md" | "lg";

// Pill controls in sentence case. Hover is a colour step; press is a small
// scale down. Nothing travels.
const base =
  "group/cta relative inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap " +
  "transition-[background-color,color,border-color,transform] duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] " +
  "active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none";

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-12 px-6 text-[15px]",
  lg: "h-14 px-8 text-base",
};

const variants: Record<Variant, string> = {
  solid: "bg-foreground text-background hover:bg-foreground/85",
  outline:
    "border border-foreground/25 bg-transparent text-foreground hover:border-foreground/60 hover:bg-foreground/[0.04]",
  ghost: "text-foreground hover:text-muted-foreground",
  // For dark surfaces: the hero film and the theatre band.
  light: "bg-theatre-foreground text-theatre hover:bg-white",
  "outline-light":
    "border border-theatre-foreground/40 bg-transparent text-theatre-foreground hover:border-theatre-foreground hover:bg-theatre-foreground/10",
};

function Inner({ children, withArrow }: { children: ReactNode; withArrow: boolean }) {
  return (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          aria-hidden="true"
          className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover/cta:translate-x-0.5"
        >
          →
        </span>
      )}
    </>
  );
}

type CommonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: ReactNode;
};

/** Thin indeterminate bar along the bottom edge while a request is in flight. */
function Progress() {
  return (
    <span
      aria-hidden="true"
      className="cta-progress pointer-events-none absolute inset-x-0 bottom-0 h-[2px] overflow-hidden"
    >
      <span className="cta-progress-bar block h-full w-2/5 bg-current opacity-70" />
    </span>
  );
}

export function CtaLink({
  to,
  variant = "solid",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...rest
}: CommonProps & LinkProps) {
  return (
    <Link to={to} className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </Link>
  );
}

export function CtaAnchor({
  variant = "solid",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...rest}>
      <Inner withArrow={withArrow}>{children}</Inner>
    </a>
  );
}

export function CtaButton({
  variant = "solid",
  size = "md",
  withArrow = false,
  className = "",
  loading = false,
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      aria-busy={loading || undefined}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      <Inner withArrow={withArrow}>{children}</Inner>
      {loading && <Progress />}
    </button>
  );
}
