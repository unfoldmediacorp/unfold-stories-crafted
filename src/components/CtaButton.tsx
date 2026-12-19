import { Link, type LinkProps } from "@tanstack/react-router";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";

type Variant = "solid" | "outline" | "ghost";
type Size = "md" | "lg";

const base =
  "group/cta relative inline-flex items-center gap-3 text-[13px] uppercase tracking-[0.22em] font-medium " +
  "transition-[transform,background-color,color,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "will-change-transform hover:-translate-y-[1px] hover:scale-[1.02] active:scale-[0.99] " +
  "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const sizes: Record<Size, string> = {
  md: "px-8 py-3",
  lg: "px-10 py-4",
};

const variants: Record<Variant, string> = {
  solid: "bg-foreground text-background hover:bg-foreground/90",
  outline:
    "border border-foreground/50 bg-transparent text-foreground hover:border-foreground hover:bg-foreground/5",
  ghost: "text-foreground hover:opacity-70",
};

function Inner({ children, withArrow }: { children: ReactNode; withArrow: boolean }) {
  return (
    <>
      <span>{children}</span>
      {withArrow && (
        <span
          aria-hidden="true"
          className="inline-block translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cta:translate-x-1.5"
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
  withArrow = true,
  className = "",
  children,
  ...rest
}: CommonProps & LinkProps) {
  const ref = useMagnetic<HTMLAnchorElement>();
  return (
    <Link
      ref={ref}
      to={to}
      data-cursor="button"
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      <Inner withArrow={withArrow}>{children}</Inner>
    </Link>
  );
}

export function CtaAnchor({
  variant = "solid",
  size = "md",
  withArrow = true,
  className = "",
  children,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const ref = useMagnetic<HTMLAnchorElement>();
  return (
    <a
      ref={ref}
      data-cursor="button"
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      <Inner withArrow={withArrow}>{children}</Inner>
    </a>
  );
}

export function CtaButton({
  variant = "solid",
  size = "md",
  withArrow = true,
  className = "",
  loading = false,
  children,
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  const ref = useMagnetic<HTMLButtonElement>();
  return (
    <button
      ref={ref}
      data-cursor="button"
      aria-busy={loading || undefined}
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...rest}
    >
      <Inner withArrow={withArrow}>{children}</Inner>
      {loading && <Progress />}
    </button>
  );
}
