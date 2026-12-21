import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
// Real frames from Unspoken EP-09 (Prasanna Balachandran), shot and produced
// by Unfold: the main frame is Cam 2, the selects sheet is nine moments
// across both cameras packed as one 3x3 sprite.
import frameImg from "@/assets/reel-frame.jpg";
import selectsImg from "@/assets/reel-selects.jpg";

export type ReelStage = { tc: string; title: string; body: string };

const FPS = 25;
/** Each stage is one minute of program time, starting at 01:00:00:00. */
const SECONDS_PER_STAGE = 60;

function formatTimecode(totalFrames: number) {
  const f = totalFrames % FPS;
  const s = Math.floor(totalFrames / FPS) % 60;
  const m = Math.floor(totalFrames / (FPS * 60)) % 60;
  const h = 1 + Math.floor(totalFrames / (FPS * 3600));
  return [h, m, s, f].map((n) => String(n).padStart(2, "0")).join(":");
}

// A fixed, hand-shaped waveform so the audio track looks recorded, not random
// on every render. Quiet open, a swell through the middle, a long tail.
const WAVE = Array.from({ length: 180 }, (_, i) => {
  const t = i / 179;
  const envelope = 0.25 + 0.75 * Math.sin(Math.PI * Math.min(1, t * 1.15));
  const detail = Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.23)) * 0.7 + 0.3;
  return Math.round(Math.max(0.08, envelope * detail) * 100) / 100;
});

function Waveform({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${WAVE.length * 4} 40`}
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full ${className}`}
    >
      {WAVE.map((v, i) => (
        <rect
          key={i}
          x={i * 4}
          y={(2000 - v * 1800) / 100}
          width={2}
          height={(v * 3600) / 100}
          rx={1}
        />
      ))}
    </svg>
  );
}

/** Background positions of the nine cells in the 3x3 selects sprite. */
const SPRITE = Array.from({ length: 9 }, (_, i) => `${(i % 3) * 50}% ${Math.floor(i / 3) * 50}%`);

function SpriteCell({ index, className = "" }: { index: number; className?: string }) {
  return (
    <div
      className={className}
      style={{
        backgroundImage: `url(${selectsImg})`,
        backgroundSize: "300% 300%",
        backgroundPosition: SPRITE[index % 9],
      }}
    />
  );
}

/**
 * The methodology as an edit suite.
 *
 * The section pins for its scroll length and the reader's scroll is the
 * playhead. One frame develops across the six stages: out of focus at
 * discovery, a contact sheet in research, a storyboard in development, flat
 * log footage in production, a grade wiped on in the edit, and the delivery
 * framing at the end. Timecode runs frame-accurately at 25 fps.
 *
 * Scroll work happens in one rAF per frame and writes CSS variables; React
 * state changes only when the stage does. Below `lg` the stages render as a
 * plain list instead.
 */
export function ProcessReel({ stages }: { stages: readonly ReelStage[] }) {
  const rootRef = useRef<HTMLElement | null>(null);
  const tcRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const wide = window.matchMedia("(min-width: 1024px)");
    const n = stages.length;
    let frame = 0;
    let current = -1;

    const update = () => {
      frame = 0;
      if (!wide.matches) return;
      const rect = root.getBoundingClientRect();
      const range = root.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(1, range)));
      const pos = p * n;
      const idx = Math.min(n - 1, Math.floor(pos));
      const local = pos - idx;
      // The grade wipes on across the middle of the edit stage.
      const wipe = idx < 4 ? 0 : idx > 4 ? 1 : Math.min(1, Math.max(0, (local - 0.15) / 0.7));

      root.style.setProperty("--p", p.toFixed(4));
      root.style.setProperty("--wipe", wipe.toFixed(4));
      const tc = formatTimecode(Math.round(p * n * SECONDS_PER_STAGE * FPS));
      for (const el of tcRefs.current) if (el) el.textContent = tc;
      if (idx !== current) {
        current = idx;
        setStage(idx);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stages.length]);

  const jumpTo = (i: number) => {
    const root = rootRef.current;
    if (!root) return;
    const range = root.offsetHeight - window.innerHeight;
    const top = root.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.35) / stages.length) * range, behavior: "smooth" });
  };

  const tcRef = (i: number) => (el: HTMLSpanElement | null) => {
    tcRefs.current[i] = el;
  };

  return (
    <>
      {/* Wide screens: the pinned edit suite */}
      <section
        ref={rootRef}
        data-stage={stage}
        aria-labelledby="methodology-title"
        className="reel hidden lg:block relative overflow-x-clip h-[620svh] bg-theatre text-theatre-foreground"
      >
        <div className="sticky top-16 h-[calc(100svh-4rem)] max-w-[1400px] mx-auto px-6 pt-10 pb-8 flex flex-col gap-8">
          <div className="flex items-baseline justify-between gap-6">
            <h2
              id="methodology-title"
              className="font-display text-[clamp(2rem,3vw,2.75rem)] leading-none tracking-[-0.02em]"
            >
              The methodology
            </h2>
            <Link
              to="/process"
              className="text-[15px] text-accent transition-colors duration-200 hover:text-theatre-foreground"
            >
              Full process
            </Link>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-12 gap-12 items-center">
            {/* Stage copy: every stage stays in the document; only the current one is shown */}
            <ol className="col-span-4 relative self-stretch">
              {stages.map((s, i) => (
                <li
                  key={s.tc}
                  aria-current={i === stage ? "step" : undefined}
                  className={
                    "absolute inset-x-0 top-1/2 -translate-y-1/2 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none " +
                    (i === stage
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none " +
                        (i < stage
                          ? "-translate-y-[calc(50%+0.75rem)]"
                          : "-translate-y-[calc(50%-0.75rem)]"))
                  }
                >
                  <p className="text-sm text-theatre-muted mb-6">
                    Stage {i + 1} of {stages.length}
                  </p>
                  <h3 className="font-display text-[clamp(2.5rem,4vw,4rem)] leading-[1.02] tracking-[-0.02em] mb-5">
                    {s.title}
                  </h3>
                  <p className="text-lg leading-relaxed text-theatre-muted max-w-sm text-pretty">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>

            {/* Program monitor */}
            <div className="col-span-8 h-full flex items-center justify-end" aria-hidden="true">
              <div className="relative aspect-video w-[min(100%,calc((100svh-24rem)*16/9))] overflow-hidden rounded-[12px] bg-black ring-1 ring-theatre-line shadow-[0_40px_80px_-40px_rgb(0_0_0/0.8)]">
                <img
                  src={frameImg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="reel-raw absolute inset-0 h-full w-full object-cover"
                />
                <img
                  src={frameImg}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="reel-grade absolute inset-0 h-full w-full object-cover"
                />

                {/* Research: contact sheet */}
                <div
                  data-on="1"
                  className="reel-layer absolute inset-0 grid grid-cols-3 grid-rows-3 gap-1 bg-black p-1"
                >
                  {SPRITE.map((_, i) => (
                    <SpriteCell
                      key={i}
                      index={i}
                      className="reel-sheet-cell rounded-[3px] bg-cover"
                    />
                  ))}
                </div>

                {/* Discovery: framing guides over an unfocused frame */}
                <div data-on="0" className="reel-layer absolute inset-[6%] border border-white/25">
                  <div className="absolute left-1/2 top-1/2 h-6 w-px -translate-x-1/2 -translate-y-1/2 bg-white/40" />
                  <div className="absolute left-1/2 top-1/2 h-px w-6 -translate-x-1/2 -translate-y-1/2 bg-white/40" />
                </div>

                {/* Development: rule of thirds */}
                <div data-on="2" className="reel-layer absolute inset-0">
                  <div className="absolute inset-y-0 left-1/3 w-px bg-white/35" />
                  <div className="absolute inset-y-0 left-2/3 w-px bg-white/35" />
                  <div className="absolute inset-x-0 top-1/3 h-px bg-white/35" />
                  <div className="absolute inset-x-0 top-2/3 h-px bg-white/35" />
                </div>

                {/* Production: camera overlay and 2.39 frame lines */}
                <div data-on="3" className="reel-layer absolute inset-0">
                  <div className="absolute inset-x-0 top-[12.8%] h-px bg-white/40" />
                  <div className="absolute inset-x-0 bottom-[12.8%] h-px bg-white/40" />
                  <div className="absolute left-4 top-4 flex items-center gap-2 timecode text-white/85">
                    <span className="h-2 w-2 rounded-full bg-[#d0463b]" />
                    REC
                  </div>
                  <div className="absolute right-4 top-4 timecode text-white/70">25 fps · 180°</div>
                </div>

                {/* Edit: the grade wipe */}
                <div data-on="4" className="reel-layer absolute inset-0">
                  <div className="reel-wipe absolute inset-0">
                    <div className="absolute inset-y-0 left-0 w-px bg-white/90" />
                    <span className="absolute top-4 right-full mr-3 timecode text-white/85">
                      Grade
                    </span>
                    <span className="absolute top-4 left-3 timecode text-white/70">Log</span>
                  </div>
                </div>

                {/* Delivery: letterbox closes in to 2.39, cut-down guides appear. Guide
                    widths are taken against the letterboxed picture height
                    (74.4% of the 16:9 frame), so 1:1 is square and 9:16 true. */}
                <div className="reel-bar reel-bar-top absolute inset-x-0 top-0 h-[12.8%] bg-black" />
                <div className="reel-bar reel-bar-bottom absolute inset-x-0 bottom-0 h-[12.8%] bg-black" />
                <div data-on="5" className="reel-layer absolute inset-0">
                  <div className="absolute inset-y-[12.8%] left-1/2 w-[41.9%] -translate-x-1/2 border border-white/40">
                    <span className="absolute left-2 top-2 timecode text-white/70">1:1</span>
                  </div>
                  <div className="absolute inset-y-[12.8%] left-1/2 w-[23.5%] -translate-x-1/2 border border-white/70">
                    <span className="absolute left-2 top-2 timecode text-white/85">9:16</span>
                  </div>
                  <span className="absolute left-4 top-[calc(12.8%+0.5rem)] timecode text-white/85">
                    Master 2.39
                  </span>
                </div>

                {/* Burn-in timecode */}
                <span
                  ref={tcRef(0)}
                  className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-[4px] bg-black/60 px-2 py-1 timecode text-white/90"
                >
                  01:00:00:00
                </span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="shrink-0">
            <div className="flex items-baseline justify-between mb-3">
              <span ref={tcRef(1)} className="timecode text-[15px] text-accent">
                01:00:00:00
              </span>
              <span className="timecode text-theatre-muted">
                {formatTimecode(stages.length * SECONDS_PER_STAGE * FPS)}
              </span>
            </div>
            <div className="relative grid grid-cols-[2.5rem_1fr] gap-x-3 gap-y-1.5">
              <span className="timecode self-center text-theatre-muted">V1</span>
              <div className="relative flex gap-1">
                {stages.map((s, i) => (
                  <button
                    key={s.tc}
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-label={`Go to ${s.title}`}
                    className={
                      "reel-clip relative h-11 flex-1 overflow-hidden rounded-[4px] text-left transition-[box-shadow,background-color] duration-300 " +
                      (i === stage
                        ? "bg-accent/25 shadow-[inset_0_0_0_1px_var(--color-accent)]"
                        : "bg-theatre-foreground/[0.06] hover:bg-theatre-foreground/[0.1]")
                    }
                  >
                    <SpriteCell
                      index={i * 2}
                      className={
                        "absolute inset-y-0 right-0 w-16 transition-opacity duration-300 " +
                        (i === stage ? "opacity-90" : "opacity-30 grayscale")
                      }
                    />
                    <span
                      className={
                        "relative block truncate px-2.5 pr-20 text-xs font-medium " +
                        (i === stage ? "text-theatre-foreground" : "text-theatre-muted")
                      }
                    >
                      {s.title}
                    </span>
                  </button>
                ))}
              </div>
              <span className="timecode self-center text-theatre-muted">A1</span>
              <div className="relative h-8 overflow-hidden rounded-[4px] bg-theatre-foreground/[0.04]">
                <Waveform className="fill-theatre-foreground/25" />
                <Waveform className="reel-played fill-accent" />
              </div>
              {/* Playhead: a full-width layer moved by the scroll, the line on its left edge */}
              <div className="pointer-events-none absolute -top-2 bottom-0 left-[calc(3.25rem-6px)] right-[-6px] overflow-hidden px-[6px]">
                <div className="relative h-full">
                  <div className="reel-playhead absolute inset-0">
                    <div className="absolute inset-y-0 left-0 w-px bg-accent" />
                    <div className="absolute top-0 -left-[5px] h-2.5 w-[11px] rounded-[2px] bg-accent" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Small screens: a plain list */}
      <section className="lg:hidden bg-theatre text-theatre-foreground px-6 py-24">
        <div className="flex items-baseline justify-between gap-6 mb-8">
          <h2 className="font-display text-[clamp(2.5rem,8vw,3.5rem)] leading-none tracking-[-0.02em]">
            The methodology
          </h2>
          <Link to="/process" className="text-[15px] text-accent">
            Full process
          </Link>
        </div>
        <ol>
          {stages.map((s) => (
            <li key={s.tc} className="border-t border-theatre-line py-10">
              <span className="timecode block text-accent mb-5">{s.tc}</span>
              <h3 className="font-display text-[2rem] leading-[1.05] mb-3">{s.title}</h3>
              <p className="text-[17px] leading-relaxed text-theatre-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
