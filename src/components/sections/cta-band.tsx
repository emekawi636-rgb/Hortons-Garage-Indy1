import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand() {
  return (
    <section className="relative px-5 pb-10 md:px-8">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[28px] border border-cyan-300/20 bg-gradient-to-br from-[#081120] via-[#0a1526] to-[#060b14] px-6 py-16 md:px-16 md:py-24">
          <div className="grid-bg absolute inset-0 opacity-60" />
          <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-cyan-400/15 blur-[100px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-600/20 blur-[100px]" />
          <div className="tick-line pointer-events-none absolute inset-x-0 top-0 h-16" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <Reveal delay={0.05}>
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                  Same-Week Availability
                </span>
              </Reveal>
              <Reveal delay={0.12}>
                <h2 className="font-display text-3xl font-semibold leading-[1.05] tracking-tight text-white sm:text-4xl md:text-5xl">
                  Your vehicle deserves a <span className="text-neon">garage that gets it.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-steel md:text-lg">
                  Book your appointment in under two minutes, or call the shop and talk to a real technician who will
                  explain everything in plain English.
                </p>
              </Reveal>
              <Reveal delay={0.24}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Button href="/contact#book" size="lg">
                    Book Appointment <ArrowRight size={17} />
                  </Button>
                  <Button href={`tel:${site.phone}`} variant="neon" size="lg">
                    <Phone size={17} /> {site.phoneDisplay}
                  </Button>
                </div>
              </Reveal>
            </div>

            <div className="grid gap-3">
              {[
                ["Rated", "4.9★ on Google"],
                ["Turnaround", "Most services same-day"],
                ["NAPA AutoCare", "Nationally-backed warranty"],
              ].map(([k, v]) => (
                <Reveal key={k} delay={0.2}>
                  <div className="glass flex items-center justify-between rounded-2xl px-6 py-4">
                    <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-steel">{k}</span>
                    <span className="font-display text-sm font-semibold text-platinum md:text-base">{v}</span>
                  </div>
                </Reveal>
              ))}
              <Reveal delay={0.28}>
                <Link
                  href={site.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex items-center justify-between rounded-2xl px-6 py-4 transition-colors hover:border-cyan-300/40"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-steel">Get Directions</span>
                  <ArrowRight size={16} className="text-cyan-300 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
