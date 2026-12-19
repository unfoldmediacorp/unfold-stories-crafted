import { useEffect, useState } from "react";

const GLYPHS = "abcdefghijklmnopqrstuvwxyz";

type TextDecodeProps = {
  text: string;
  /** Wait before the scramble starts, in ms. */
  delay?: number;
  /** Time for every character to resolve, in ms. */
  duration?: number;
  className?: string;
};

/**
 * Text that unscrambles into place, left to right.
 *
 * The real text always occupies the layout (an invisible copy sets the width),
 * so nothing shifts while the characters change. Screen readers get the real
 * text only. Server render and reduced-motion users see the final text.
 */
export function TextDecode({ text, delay = 400, duration = 900, className }: TextDecodeProps) {
  const [display, setDisplay] = useState(text);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let start = 0;
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const t = Math.min(1, (now - start) / duration);
        const resolved = Math.floor(t * text.length);
        setDisplay(
          text
            .split("")
            .map((ch, i) =>
              i < resolved || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
            )
            .join(""),
        );
        if (t < 1) raf = requestAnimationFrame(tick);
        else setDisplay(text);
      };
      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
      setDisplay(text);
    };
  }, [text, delay, duration]);

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-grid whitespace-nowrap">
        <span className="invisible col-start-1 row-start-1">{text}</span>
        <span className="col-start-1 row-start-1">{display}</span>
      </span>
    </span>
  );
}
