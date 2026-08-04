import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, Phone, Star } from "lucide-react";
import { services } from "@/lib/data";
import { site } from "@/lib/site";
import { FacebookIcon } from "@/components/ui/icon";

const quick = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Reviews", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#05070d]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-5 pb-10 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center overflow-hidden rounded-xl border border-cyan-300/30 bg-gradient-to-br from-[#0a1424] to-[#0a0f1a]">
                <Image src="/logo.png" alt={site.name} width={48} height={48} className="object-contain" />
              </div>
              <div className="leading-none">
                <p className="font-display text-lg font-bold text-white">
                  HORTON&apos;S <span className="text-neon">GARAGE</span>
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-steel">Indianapolis · IN</p>
              </div>
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-steel">
              {site.tagline}. A family-operated precision auto repair and tire center serving Indianapolis since{" "}
              {site.founded} — honest diagnostics, factory-spec repairs, and dealership-grade quality without the
              dealership-sized invoice.
            </p>
            <div className="mt-6 flex items-center gap-2">
              <span className="flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-platinum">
                <Star size={13} className="fill-amber-400 text-amber-400" /> {site.googleRating}
              </span>
              <span className="font-mono text-xs text-steel">{site.reviewCount}+ Google reviews</span>
            </div>
            <div className="mt-6 flex gap-3">
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-steel transition-all hover:border-cyan-300/40 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]"
              >
                <FacebookIcon className="transition-colors" size={17} />
              </a>
              <a
                href={`tel:${site.phone}`}
                aria-label="Call us"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-steel transition-all hover:border-cyan-300/40 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]"
              >
                <Phone size={17} />
              </a>
              <a
                href={`mailto:${site.email}`}
                aria-label="Email us"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-steel transition-all hover:border-cyan-300/40 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,229,255,0.2)]"
              >
                <Mail size={17} />
              </a>
            </div>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300">Navigate</p>
            <ul className="mt-5 space-y-3">
              {quick.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-steel transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300">Services</p>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="text-sm text-steel transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-cyan-300">Visit The Shop</p>
            <ul className="mt-5 space-y-4 text-sm text-steel">
              <li className="flex gap-3">
                <MapPin size={17} className="mt-0.5 shrink-0 text-cyan-300/70" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.city}, {site.address.state} {site.address.zip}
                </span>
              </li>
              <li className="flex gap-3">
                <Phone size={17} className="shrink-0 text-cyan-300/70" />
                <a href={`tel:${site.phone}`} className="transition-colors hover:text-white">
                  {site.phoneDisplay}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail size={17} className="shrink-0 text-cyan-300/70" />
                <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-white">
                  {site.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={17} className="mt-0.5 shrink-0 text-cyan-300/70" />
                <span>
                  Mon – Fri
                  <br />
                  8:00 AM – 6:00 PM
                  <br />
                  <span className="text-steel/70">Sat · Sun · Closed</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/8 pt-7 md:flex-row">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-steel/70">
            © {new Date().getFullYear()} {site.legalName} · All rights reserved
          </p>
          <div className="flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em]">
            <Link href="/privacy" className="text-steel/70 transition-colors hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="text-steel/70 transition-colors hover:text-white">
              Terms
            </Link>
            <span className="text-steel/70">NAPA AutoCare Center</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
