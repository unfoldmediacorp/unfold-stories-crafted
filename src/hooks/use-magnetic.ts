import { useEffect, useRef } from "react";

/**
 * Pulls an element a few pixels toward the pointer while it is hovered.
 *
 * Desktop pointers only, and never for people who asked for reduced motion.
 * It sets `transform`, which composes with Tailwind's separate `translate`
 * and `scale` properties, so the existing hover lift keeps working. The
 * element's own `transition` on transform provides the easing.
 */
export function useMagnetic<T extends HTMLElement>(strength = 0.22, max = 7) {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const clamp = (v: number) => Math.max(-max, Math.min(max, v));

    const onMove = (e: PointerEvent) => {
      if (el instanceof HTMLButtonElement && el.disabled) return;
      const r = el.getBoundingClientRect();
      const x = clamp((e.clientX - (r.left + r.width / 2)) * strength);
      const y = clamp((e.clientY - (r.top + r.height / 2)) * strength);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    };
    const onLeave = () => {
      cancelAnimationFrame(raf);
      el.style.transform = "";
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.style.transform = "";
    };
  }, [strength, max]);

  return ref;
}
