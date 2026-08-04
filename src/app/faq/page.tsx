import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { AccordionItem } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";
import { Button } from "@/components/ui/button";
import { Phone } from "lucide-react";
import { faqs } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Answers to common questions about appointments, estimates, warranties, tires, and repairs at Horton's Garage Indy.",
};

export default function FaqPage() {
  return (
    <>
      <PageHeader
        kicker="Frequently asked"
        crumbs={[{ label: "FAQ" }]}
        title={
          <>
            Everything you need to know, <span className="text-neon">straight answers.</span>
          </>
        }
        description="If you don't see your question here, call the shop — a real technician picks up, not a call center."
      />

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-3xl space-y-3">
          {faqs.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.05}>
              <AccordionItem q={f.q} a={f.a} defaultOpen={i === 0} />
            </Reveal>
          ))}

          <Reveal delay={0.3}>
            <div className="glass mt-10 flex flex-col items-center gap-5 rounded-3xl p-8 text-center">
              <p className="font-display text-xl font-semibold text-white">Still have a question?</p>
              <p className="max-w-md text-sm leading-relaxed text-steel">
                Talk to the people who will actually work on your car. James answers the phone himself.
              </p>
              <Button href={`tel:${site.phone}`} variant="neon">
                <Phone size={16} /> {site.phoneDisplay}
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
