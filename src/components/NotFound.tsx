import { useRouterState } from "@tanstack/react-router";
import { useState, type CSSProperties } from "react";
import { PageShell } from "./PageShell";
import { CtaLink } from "./CtaButton";

const fieldLabel =
  "block font-mono text-[10px] md:text-[11px] uppercase tracking-[0.2em] text-accent leading-none";
const fieldValue = "block font-mono text-sm md:text-base text-[#f4f0ea] mt-2";

/**
 * Custom 404, set as a film slate. The page you asked for was never shot, so
 * the headline is "written" on the board.
 *
 * Motion model (all CSS, defined in styles.css, all behind reduced-motion):
 *  - The clapstick is hinged at its left end and drops from ~12deg to closed.
 *  - On impact (46% of the 900ms timeline) the slate thumps down 3px and the
 *    board flashes, so the three effects read as one event.
 *  - The headline wipes in left to right after the clap, like chalk.
 *  - Clicking the clapstick (a real button) claps again and advances TAKE.
 *    A CSS animation only restarts when its name changes, so each clap flips
 *    `data-clap` between "a" and "b", which map to identical keyframes.
 */
export function NotFound() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [claps, setClaps] = useState(0);
  const take = String(Math.min(claps + 1, 99)).padStart(2, "0");

  return (
    <PageShell>
      <section className="border-b border-border">
        {/* Top padding doubles as headroom for the raised clapstick. */}
        <div className="max-w-[1400px] mx-auto px-6 pt-[clamp(4.5rem,15vw,10.5rem)] pb-16 md:pb-24">
          <div
            className="slate mx-auto w-full max-w-[760px]"
            data-clap={claps % 2 === 0 ? "a" : "b"}
            style={{ "--clap-delay": claps === 0 ? "450ms" : "0ms" } as CSSProperties}
          >
            {/* Clapstick. The visual stick rotates; the button stays put so the
                click target never moves under the pointer. */}
            <div className="slate-zone relative z-10">
              <div className="slate-stick slate-arm slate-stripes-a" aria-hidden="true" />
              <button
                type="button"
                data-cursor="button"
                onClick={() => setClaps((c) => c + 1)}
                aria-label={`Clap the slate again. Currently take ${take}.`}
                className="absolute inset-0 z-10 cursor-pointer rounded-[3px]"
              />
              <span className="slate-hinge" aria-hidden="true" />
            </div>
            <div className="slate-stick slate-stripes-b" aria-hidden="true" />

            <div className="slate-board">
              <div
                className="slate-cell col-span-6 md:col-span-3 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Roll</span>
                <span className={fieldValue}>A01</span>
              </div>
              {/* The number the page is named after: full-width and first on
                  phones, centre cell on desktop. */}
              <div
                className="slate-cell col-span-12 md:col-span-6 order-first md:order-none px-3 py-5 md:px-5 md:py-7"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Scene</span>
                <span className="block mt-1 font-display italic font-semibold text-[#f4f0ea] text-[clamp(5.5rem,22vw,8.5rem)] md:text-[clamp(5rem,11vw,8.5rem)] leading-[0.95] tracking-tighter">
                  404
                </span>
              </div>
              <div
                className="slate-cell col-span-6 md:col-span-3 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Take</span>
                <span key={take} className={`${fieldValue} slate-tick`}>
                  {take}
                </span>
              </div>

              <div
                className="slate-cell col-span-12 md:col-span-6 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Prod.</span>
                <span className={fieldValue}>Unfold Media Corp</span>
              </div>
              <div
                className="slate-cell col-span-12 md:col-span-6 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Requested</span>
                <span className={`${fieldValue} break-all line-clamp-1`}>{pathname}</span>
              </div>

              <div className="slate-cell col-span-12 px-4 py-6 md:px-8 md:py-10">
                <span className={fieldLabel} aria-hidden="true">
                  Notes
                </span>
                <h1 className="mt-4 font-display font-semibold text-[#f4f0ea] text-[clamp(1.9rem,5.4vw,3.6rem)] leading-[1.05] tracking-tight">
                  <span className="chalk-line block w-fit mx-auto italic">This page</span>
                  <span
                    className="chalk-line block w-fit mx-auto not-italic"
                    style={{ animationDelay: "1250ms" }}
                  >
                    hasn't been filmed.
                  </span>
                </h1>
              </div>

              <div
                className="slate-cell col-span-6 md:col-span-3 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>FPS</span>
                <span className={fieldValue}>24</span>
              </div>
              <div
                className="slate-cell col-span-6 md:col-span-3 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Sound</span>
                <span className={fieldValue}>MOS</span>
              </div>
              <div
                className="slate-cell col-span-6 md:col-span-3 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Int. / Ext.</span>
                <span className={fieldValue}>Ext.</span>
              </div>
              <div
                className="slate-cell col-span-6 md:col-span-3 px-3 py-3 md:px-4"
                aria-hidden="true"
              >
                <span className={fieldLabel}>Day / Night</span>
                <span className={fieldValue}>Day</span>
              </div>

              <span className="slate-flash" aria-hidden="true" />
            </div>
          </div>

          <p
            className="stage-rise mt-6 text-center font-mono text-[11px] uppercase tracking-[0.2em] text-subtle"
            style={{ animationDelay: "1100ms" }}
          >
            Click the clapstick for another take
          </p>

          <div
            className="stage-rise mt-10 md:mt-12 flex flex-wrap items-center justify-center gap-3"
            style={{ animationDelay: "1250ms" }}
          >
            <CtaLink to="/" withArrow>
              Return home
            </CtaLink>
            <CtaLink to="/contact" variant="outline">
              Tell us about it
            </CtaLink>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
