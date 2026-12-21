import { createFileRoute, Link } from "@tanstack/react-router";
import { PageShell } from "@/components/PageShell";
import { CtaLink } from "@/components/CtaButton";
import { ProcessReel } from "@/components/ProcessReel";
import heroImg from "@/assets/hero.jpg";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { absoluteUrl } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Unfold Media Corp | Cinematic Storytelling Studio, Coimbatore" },
      {
        name: "description",
        content:
          "A cinematic storytelling studio in Coimbatore, India. Brand films, founder stories, documentaries and campaigns for ambitious businesses.",
      },
      {
        property: "og:title",
        content: "Unfold Media Corp | Cinematic Storytelling Studio, Coimbatore",
      },
      {
        property: "og:description",
        content:
          "A cinematic storytelling studio in Coimbatore, India. Brand films, founder stories, documentaries and campaigns for ambitious businesses.",
      },
      { property: "og:url", content: absoluteUrl("/") },
    ],
    links: [
      { rel: "canonical", href: absoluteUrl("/") },
      // The hero poster is the LCP element; preloading it lets the browser
      // fetch it in parallel with the JS bundle instead of after hydration.
      { rel: "preload", as: "image", href: heroImg, fetchPriority: "high" },
    ],
  }),
  component: HomePage,
});

const services = [
  "Advertisements",
  "Brand Story Films",
  "Social Media Marketing",
  "Founder Stories",
  "Brand Strategy",
  "Creative Direction",
] as const;

// The six canonical stages. Keep in step with src/routes/process.tsx, which
// carries the long-form version of each one. Each stage is stamped with the
// program timecode it starts on: one minute per stage from 01:00:00:00, the
// conventional program start on an edit timeline.
const process = [
  {
    tc: "01:00:00:00",
    title: "Discovery",
    body: "We listen. To the business, the founder, the audience, the reason this film needs to exist.",
  },
  {
    tc: "01:01:00:00",
    title: "Research",
    body: "Category, audience and history. The ideas that survive on set were resolved long before it.",
  },
  {
    tc: "01:02:00:00",
    title: "Creative Development",
    body: "A single-minded narrative: the throughline that every frame will serve.",
  },
  {
    tc: "01:03:00:00",
    title: "Production",
    body: "Considered direction, cinematic capture, natural light and human moments.",
  },
  {
    tc: "01:04:00:00",
    title: "Editing",
    body: "Edit, colour, sound. The quiet craft where a film finds its final voice.",
  },
  {
    tc: "01:05:00:00",
    title: "Delivery",
    body: "Master files, cut-downs, and a release plan built for the platforms that matter.",
  },
] as const;

function HomePage() {
  return (
    <PageShell>
      {/* Hero: the film, full bleed, with the title set on its darker lower third */}
      <header className="relative isolate h-[calc(100svh-4rem)] min-h-[36rem] max-h-[60rem] overflow-hidden bg-theatre text-theatre-foreground">
        <div className="absolute inset-0 -z-10">
          <BackgroundVideo
            asset="hero"
            poster={heroImg}
            alt="Mist rolling over the Western Ghats at dawn, near Coimbatore"
            priority
            className="h-full w-full"
          />
        </div>
        {/* A tone shift inside the one neutral, so the title reads on any frame */}
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-theatre via-theatre/40 to-theatre/0" />

        <div className="h-full max-w-[1400px] mx-auto px-6 pb-12 md:pb-16 grid grid-cols-12 gap-6 content-end">
          <h1 className="col-span-12 lg:col-span-8 font-display font-normal text-[clamp(3.5rem,9vw,8.5rem)] leading-[0.92] tracking-[-0.02em]">
            <span className="title-mask">
              <em className="title-line">Unfolding</em>
            </span>
            <span className="title-mask">
              <span className="title-line [animation-delay:120ms]">Your Vision.</span>
            </span>
          </h1>
          <div className="col-span-12 lg:col-span-4 self-end stage-rise [animation-delay:420ms]">
            <p className="text-lg leading-relaxed text-pretty text-theatre-muted max-w-sm mb-8">
              We are an advertising and creative studio built for the clarity and craft of your
              business.
            </p>
            <div className="flex flex-wrap gap-3">
              <CtaLink to="/contact" variant="light">
                Start a project
              </CtaLink>
              <CtaLink to="/process" variant="outline-light">
                Explore our process
              </CtaLink>
            </div>
          </div>
        </div>
      </header>

      {/* Who we are: one idea, one screen */}
      <section className="px-6 py-32 md:py-48">
        <p className="max-w-5xl mx-auto text-center font-display text-[clamp(1.875rem,3.6vw,3.25rem)] leading-[1.2] tracking-[-0.01em] text-balance">
          Unfold Media Corp is built under one single conviction: that every brand has a vision, a
          purpose and a story to tell. We help them say it with purpose and craft.
        </p>
      </section>

      {/* Services */}
      <section className="px-6 pb-32 md:pb-48">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex items-end justify-between gap-6 mb-12 md:mb-16">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-[-0.02em]">
              Services
            </h2>
            <Link
              to="/services"
              className="text-[15px] text-accent-ink transition-colors duration-200 hover:text-foreground"
            >
              All services
            </Link>
          </div>
          <ul className="grid md:grid-cols-2 md:gap-x-12 border-b border-border">
            {services.map((s) => (
              <li
                key={s}
                className="border-t border-border py-6 md:py-8 font-display text-[clamp(1.75rem,3vw,2.75rem)] leading-tight"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProcessReel stages={process} />

      {/* Selected work: teaser for the archive, which is still in production */}
      <section className="px-6 py-32 md:py-48">
        <div className="max-w-[1400px] mx-auto grid grid-cols-12 gap-6 items-end">
          <h2 className="col-span-12 md:col-span-7 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none tracking-[-0.02em]">
            Selected work
          </h2>
          <div className="col-span-12 md:col-span-4 md:col-start-9">
            <p className="text-[17px] text-muted-foreground leading-relaxed text-pretty mb-6">
              Until then, the process page is the most honest account of how the work gets made, and
              the fastest way to judge whether we are right for yours.
            </p>
            <Link
              to="/work"
              className="text-[15px] text-accent-ink transition-colors duration-200 hover:text-foreground"
            >
              The archive
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 pt-16 pb-32 md:pb-48 text-center">
        <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em] mb-12">
          Let&apos;s tell your story.
        </h2>
        <CtaLink to="/contact" size="lg" withArrow>
          Start your project
        </CtaLink>
      </section>
    </PageShell>
  );
}
