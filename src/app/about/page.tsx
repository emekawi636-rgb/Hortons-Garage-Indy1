import type { Metadata } from "next";
import { Check, MapPin } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { StatsBand } from "@/components/sections/stats-band";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { CtaBand } from "@/components/sections/cta-band";
import { Img } from "@/components/ui/img";
import { img } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Owner-operated auto repair in Indianapolis since 2019. Honest diagnostics, photo estimates, NAPA AutoCare backed workmanship.",
};

const values = [
  { title: "Honesty first", text: "We'd rather lose a job than sell you a part you don't need. That's not a slogan — it's how we keep customers for years." },
  { title: "Precision by default", text: "Factory specs, real measurements, torque specs followed. If it isn't measured, it isn't finished." },
  { title: "Explain everything", text: "Photos, plain-English breakdowns and itemized quotes. You'll understand your vehicle better with every visit." },
  { title: "Care beyond the bay", text: "Clean handovers, your choice of air freshener, and a follow-up check-in. Small things, done every time." },
];

const timeline = [
  { year: "2019", text: "Horton's Garage Indy opens its doors in Indianapolis — one bay, one mission: honest repair." },
  { year: "2020", text: "Word spreads fast. The customer list grows on recommendations alone." },
  { year: "2022", text: "The shop moves to a larger space at 1111 Nelson Avenue — bigger than it looks, with full lifts and proper tooling." },
  { year: "2024", text: "Joins the NAPA AutoCare network, bringing nationally-backed warranties to every qualifying repair." },
  { year: "Today", text: "A 4.9★ shop on Google with hundreds of reviews, servicing BMW, Ford, Honda, Toyota, Chevy and everything in between." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        kicker="Our story"
        crumbs={[{ label: "About" }]}
        title={
          <>
            Built on torque wrenches, <span className="text-neon">trusted by name.</span>
          </>
        }
        description={`${site.name} is a family-operated precision auto repair and tire center serving Indianapolis since ${site.founded}. We're the shop your neighbors told you about.`}
      />

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <div className="order-2 lg:order-1">
              <Reveal>
                <h2 className="font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
                  A shop that started with one simple idea: <span className="text-neon">treat customers like neighbors.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 leading-relaxed text-steel">
                  Owner James Horton built this shop on a belief that broke the industry mold — that car owners deserve to
                  understand their vehicles, see exactly what&apos;s wrong, and approve every dollar before it&apos;s spent. No
                  mystery repairs. No fear-based upselling. No technical jargon designed to confuse.
                </p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 leading-relaxed text-steel">
                  Today the garage at 1111 Nelson Avenue is bigger than it looks from the street: full lifts, factory-grade
                  scan tools, a NAPA AutoCare badge, and a team that still picks up the phone personally — because James
                  still answers it.
                </p>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {values.map((v) => (
                    <div key={v.title} className="glass rounded-2xl p-5">
                      <p className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                        <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-400/15 text-cyan-300">
                          <Check size={13} />
                        </span>
                        {v.title}
                      </p>
                      <p className="mt-2 text-[13px] leading-relaxed text-steel">{v.text}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="order-1 lg:order-2">
              <Reveal>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <Img src={img("1503736334956-4c8f8e92946d")} alt="Horton's Garage Indy technician at work" className="aspect-[4/5] w-full" imgClassName="object-cover" priority sizes="(min-width: 1024px) 50vw, 100vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04060b]/70 via-transparent to-transparent" />
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <div className="glass mt-5 flex items-center gap-4 rounded-2xl p-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <MapPin size={20} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">{site.address.street}</p>
                    <p className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.18em] text-steel">
                      {site.address.city}, {site.address.state} {site.address.zip}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-5xl">
          <SectionHeading
            kicker="Milestones"
            title={
              <>
                The road <span className="text-neon">so far.</span>
              </>
            }
          />
          <div className="relative space-y-8 border-l border-white/10 pl-8 md:pl-12">
            {timeline.map((t, i) => (
              <Reveal key={t.year} delay={i * 0.06}>
                <div className="relative">
                  <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center md:-left-[57px]">
                    <span className="h-3.5 w-3.5 rounded-full border-2 border-cyan-300 bg-[#04060b] shadow-[0_0_16px_rgba(0,229,255,0.4)]" />
                  </span>
                  <div className="glass rounded-2xl p-6">
                    <span className="font-display text-xl font-bold text-neon">{t.year}</span>
                    <p className="mt-2 text-sm leading-relaxed text-steel md:text-[15px]">{t.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StatsBand />
      <WhyChooseUs />

      <section className="relative px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <SectionHeading
            kicker="Meet the team"
            title={
              <>
                One owner. <span className="text-neon">One standard.</span>
              </>
            }
            description="When you call, you talk to the people who'll work on your car. That's the whole idea."
          />
          <Reveal>
            <div className="glass mx-auto max-w-md rounded-3xl p-8">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full border border-cyan-300/40 bg-gradient-to-br from-cyan-400/20 to-blue-600/10 font-display text-3xl font-bold text-cyan-200">
                J
              </div>
              <p className="mt-5 font-display text-xl font-semibold text-white">James Horton</p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.22em] text-steel">Founder &amp; Lead Technician</p>
              <p className="mt-4 text-sm leading-relaxed text-steel">
                The face (and voice) of the shop. James diagnoses, estimates, repairs and personally follows up on every
                vehicle — and he&apos;ll show you the parts he replaced, every time.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
