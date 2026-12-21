import { Link } from "@tanstack/react-router";
import { Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { STUDIO } from "@/lib/site";

const linkCls = "transition-colors duration-200 hover:text-foreground";

const studioLinks = [
  { to: "/services", label: "Services" },
  { to: "/process", label: "Process" },
  { to: "/about", label: "About" },
  { to: "/work", label: "Work" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-[1400px] mx-auto px-6 pt-16 pb-12 md:pt-24 grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-6">
          <div className="font-display text-3xl md:text-4xl tracking-tight mb-4">
            Unfold Media Corp
          </div>
          <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
            A cinematic storytelling studio in Coimbatore. Films for founders and businesses who
            prefer craft to noise.
          </p>
        </div>

        <address className="md:col-span-4 not-italic text-sm text-muted-foreground leading-relaxed flex flex-col gap-3">
          <h2 className="label text-foreground mb-1">Studio</h2>
          <div className="flex items-start gap-2.5">
            <MapPin size={16} strokeWidth={1.5} className="shrink-0 mt-0.5" />
            <span>
              {STUDIO.streetAddress}
              <br />
              {STUDIO.addressLocality} {STUDIO.postalCode}, {STUDIO.addressRegion}
            </span>
          </div>
          <a
            href={`mailto:${STUDIO.email}`}
            className={`inline-flex items-center gap-2.5 ${linkCls}`}
          >
            <Mail size={16} strokeWidth={1.5} className="shrink-0" />
            <span>{STUDIO.email}</span>
          </a>
          <a
            href={`tel:${STUDIO.telephone.replace(/\s/g, "")}`}
            className={`inline-flex items-center gap-2.5 ${linkCls}`}
          >
            <Phone size={16} strokeWidth={1.5} className="shrink-0" />
            <span>{STUDIO.telephone}</span>
          </a>
        </address>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="label text-foreground mb-4">Pages</h2>
          <ul className="flex flex-col gap-3 text-sm text-muted-foreground">
            {studioLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={linkCls}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="max-w-[1400px] mx-auto px-6">
        <div className="border-t border-border py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[13px] text-muted-foreground">
          <div>© {new Date().getFullYear()} Unfold Media Corp · All rights reserved</div>
          <div>Coimbatore, Tamil Nadu, India</div>
          <div className="flex items-center gap-4">
            <a
              href={STUDIO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={linkCls}
            >
              <Instagram size={18} strokeWidth={1.5} />
            </a>
            <a
              href={STUDIO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={linkCls}
            >
              <Linkedin size={18} strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
