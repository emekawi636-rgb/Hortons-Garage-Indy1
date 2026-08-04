import { ArrowUpRight, Camera, Phone } from "lucide-react";
import { img } from "@/lib/data";
import { site } from "@/lib/site";
import { Img } from "@/components/ui/img";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

const points = [
  { icon: "award", text: "Owner-operated by James, a master of the trade since 2019" },
  { icon: "settings", text: "NAPA AutoCare center with nationally-backed warranties" },
  { icon: "message-circle", text: "Photo estimates and plain-English explanations, always" },
  { icon: "thumbs-up", text: "Clean handovers, fresh-scent air freshener, zero surprises" },
];

export function AboutPreview() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative">
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                <Img
                  src={img("1633265486064-086b219458ec")}
                  alt="Inside the Horton's Garage Indy workshop in Indianapolis"
                  className="aspect-[4/5] w-full"
                  imgClassName="object-cover"
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04060b]/70 via-transparent to-transparent" />
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="glass absolute -bottom-8 -right-4 hidden w-64 overflow-hidden rounded-2xl p-5 md:block lg:-right-10">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-cyan-300/30 bg-cyan-400/10 text-cyan-300">
                    <Camera size={22} />
                  </div>
                  <div>
                    <p className="font-display text-lg font-bold text-white">Since {site.founded}</p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">Indianapolis, IN</p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="absolute -top-6 -left-4 hidden items-center gap-3 rounded-2xl border border-cyan-300/30 bg-[#060b14]/90 px-5 py-4 backdrop-blur md:flex">
                <span className="font-display text-3xl font-bold text-neon">{site.googleRating}</span>
                <div>
                  <p className="text-xs font-semibold text-white">Google Rating</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-steel">
                    {site.reviewCount}+ reviews
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div>
            <Reveal>
              <span className="mb-4 inline-flex items-center gap-2.5 rounded-full border border-cyan-300/25 bg-cyan-400/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300">
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300 glow-line" />
                Who we are
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl">
                A neighborhood garage with <span className="text-neon">dealership-grade standards.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-6 text-base leading-relaxed text-steel md:text-lg">
                We&apos;re the shop that&apos;s bigger than it looks, staffed by technicians who treat your vehicle like
                their own. From a check engine light to a full fleet program, you get real diagnostics, real photos, and
                honest answers — before we spend a dollar of your money.
              </p>
            </Reveal>

            <div className="mt-8 space-y-4">
              {points.map((p, i) => (
                <Reveal key={p.text} delay={0.2 + i * 0.07}>
                  <div className="flex items-center gap-4">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-cyan-300/25 bg-cyan-400/10 text-cyan-300">
                      <Icon name={p.icon} size={17} />
                    </span>
                    <p className="text-sm text-platinum md:text-[15px]">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.5}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/about">
                  Our Story <ArrowUpRight size={16} />
                </Button>
                <Button href={`tel:${site.phone}`} variant="ghost">
                  <Phone size={16} /> Talk to James
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
