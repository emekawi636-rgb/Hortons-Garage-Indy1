import { whyUs } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { GlowCard } from "@/components/ui/glow-card";
import { Icon } from "@/components/ui/icon";

export function WhyChooseUs() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute left-0 top-60 h-[360px] w-[360px] rounded-full bg-cyan-400/8 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          kicker="Why Horton's Garage"
          title={
            <>
              The difference is <span className="text-neon">under the hood.</span>
            </>
          }
          description="Anyone can turn a wrench. We built a shop where transparency, training and genuine care are engineered into every single appointment."
        />

        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((f) => (
            <StaggerItem key={f.title}>
              <GlowCard className="group h-full rounded-3xl">
                <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-500 hover:border-cyan-300/30">
                  <div className="grid h-12 w-12 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-cyan-300 transition-all duration-500 group-hover:border-cyan-300/40 group-hover:shadow-[0_0_24px_rgba(0,229,255,0.25)]">
                    <Icon name={f.icon} size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-steel">{f.text}</p>
                </div>
              </GlowCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
