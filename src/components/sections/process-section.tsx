import { processSteps } from "@/lib/data";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

export function ProcessSection() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          kicker="The process"
          title={
            <>
              From appointment to <span className="text-neon">clean handover.</span>
            </>
          }
          description="A transparent four-step flow designed to keep you informed and in control — no surprises, no upselling, no mystery invoices."
        />

        <Stagger className="relative grid gap-5 md:grid-cols-4">
          <div className="tick-line absolute left-0 right-0 top-[38px] hidden h-px md:block" aria-hidden />
          {processSteps.map((step) => (
            <StaggerItem key={step.num}>
              <div className="group relative">
                <div className="relative z-10 grid h-[76px] w-[76px] place-items-center rounded-2xl border border-white/10 bg-[#070c16] font-display text-2xl font-bold text-cyan-300 transition-all duration-500 group-hover:border-cyan-300/50 group-hover:shadow-[0_0_30px_rgba(0,229,255,0.2)]">
                  {step.num}
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-steel">{step.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
