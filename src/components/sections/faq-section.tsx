import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { faqs } from "@/lib/data";
import { AccordionItem } from "@/components/ui/accordion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function FaqSection({ limit = 5 }: { limit?: number }) {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto max-w-4xl">
        <SectionHeading
          kicker="Quick answers"
          title={
            <>
              The questions <span className="text-neon">everyone asks.</span>
            </>
          }
          description="Straight answers to the things drivers want to know before they trust a new shop with their vehicle."
        />

        <div className="space-y-3">
          {faqs.slice(0, limit).map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <AccordionItem q={f.q} a={f.a} defaultOpen={i === 0} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 transition-colors hover:text-white"
          >
            View all FAQs <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
