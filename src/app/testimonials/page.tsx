import type { Metadata } from "next";
import { ExternalLink } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Stagger, StaggerItem, Reveal } from "@/components/ui/reveal";
import { StarRating } from "@/components/ui/star-rating";
import { GlowCard } from "@/components/ui/glow-card";
import { CtaBand } from "@/components/sections/cta-band";
import { testimonials } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Reviews & Testimonials",
  description: `Real Google reviews from Indianapolis drivers. Rated ${site.googleRating} stars across ${site.reviewCount}+ reviews at Horton's Garage Indy.`,
};

export default function TestimonialsPage() {
  const counts = [98, 0, 0, 0, 2];
  const labels = ["5 Star", "4 Star", "3 Star", "2 Star", "1 Star"];

  return (
    <>
      <PageHeader
        kicker="Reviews & testimonials"
        crumbs={[{ label: "Reviews" }]}
        title={
          <>
            The word on the street is <span className="text-neon">4.9 stars.</span>
          </>
        }
        description={`Unfiltered feedback from real Indianapolis drivers across ${site.reviewCount}+ Google reviews. We don't edit our drivers — we earn them.`}
      >
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center gap-6 md:flex-row md:justify-center">
            <div className="flex items-center gap-5">
              <span className="font-display text-7xl font-bold text-neon">{site.googleRating}</span>
              <div className="text-left">
                <StarRating rating={5} size={18} />
                <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                  {site.reviewCount}+ Google reviews
                </p>
              </div>
            </div>
            <div className="hidden h-16 w-px bg-white/10 md:block" />
            <div className="space-y-1.5">
              {counts.map((c, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="w-12 font-mono text-[11px] text-steel">{labels[i]}</span>
                  <div className="h-2 w-40 overflow-hidden rounded-full bg-white/8">
                    <div className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${c}%` }} />
                  </div>
                  <span className="w-9 font-mono text-[11px] text-steel">{c}%</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </PageHeader>

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <Stagger className="columns-1 gap-5 md:columns-2 lg:columns-3 [&>*]:mb-5">
            {testimonials.map((t, i) => (
              <StaggerItem key={i} className="break-inside-avoid">
                <GlowCard className="rounded-3xl">
                  <figure className="card-sheen relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-7">
                    <span className="pointer-events-none absolute -right-6 -top-6 font-display text-[120px] leading-none text-white/[0.04]">
                      ”
                    </span>
                    <div className="flex items-center justify-between">
                      <StarRating rating={t.rating} />
                      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300/70">Google</span>
                    </div>
                    <blockquote className="mt-5 text-sm leading-relaxed text-platinum md:text-[15px]">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-6 flex items-center gap-3 border-t border-white/8 pt-5">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-cyan-300/30 bg-gradient-to-br from-cyan-400/20 to-blue-600/10 font-display font-bold text-cyan-200">
                        {t.name.charAt(0)}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{t.name}</p>
                        <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-steel">{t.detail}</p>
                      </div>
                    </figcaption>
                  </figure>
                </GlowCard>
              </StaggerItem>
            ))}
          </Stagger>

          <div className="mt-12 text-center">
            <a
              href={site.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-300/50 hover:shadow-[0_0_28px_rgba(0,229,255,0.18)]"
            >
              Leave us a Google review <ExternalLink size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
