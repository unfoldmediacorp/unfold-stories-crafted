import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logoU from "@/assets/logo-u.png";
import { CtaLink } from "@/components/CtaButton";

const nav = [
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on Escape, and whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <nav
      aria-label="Primary"
      className={
        "sticky top-0 z-50 border-b bg-background transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] " +
        (scrolled || open ? "border-border" : "border-transparent")
      }
    >
      <div className="flex h-16 items-center justify-between gap-8 px-6 max-w-[1400px] mx-auto">
        <Link to="/" aria-label="Unfold Media Corp, home" className="flex items-center gap-2.5">
          <img
            src={logoU}
            alt=""
            width={256}
            height={256}
            fetchPriority="high"
            decoding="async"
            className="h-9 w-auto"
          />
          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.375rem] font-semibold tracking-tight text-foreground">
              Unfold
            </span>
            <span
              aria-hidden="true"
              className="mt-1 w-full text-center font-mono text-[9px] tracking-[0.2em] uppercase text-foreground"
            >
              Media Corp
            </span>
            <span className="sr-only">Media Corp</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm">
          {nav.map((item) => {
            const active = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={active ? "page" : undefined}
                className={
                  "py-1 transition-colors duration-200 " +
                  (active ? "text-foreground" : "text-muted-foreground hover:text-foreground")
                }
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <div className="hidden md:block">
          <CtaLink to="/contact" size="sm">
            Start a project
          </CtaLink>
        </div>
        <button
          className="md:hidden text-sm font-medium"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {/* Always mounted so the panel can animate; `inert` keeps it out of reach when closed. */}
      <div
        id="mobile-menu"
        inert={!open}
        className={
          "md:hidden grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none " +
          (open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")
        }
      >
        <div className="overflow-hidden">
          <div className="px-6 pt-4 pb-8 flex flex-col">
            {nav.map((item) => {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={
                    "py-3 font-display text-3xl transition-colors duration-200 " +
                    (active ? "text-foreground" : "text-muted-foreground")
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
