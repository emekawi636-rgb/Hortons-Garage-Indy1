import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/lib/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { TestimonialCarousel } from "@/components/ui/testimonial-carousel";

export function TestimonialsSection() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute right-0 top-32 h-[360px] w-[360px] rounded-full bg-blue-600/8 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          kicker="Proof from the driver's seat"
          title={
            <>
              Drivers don&apos;t just recommend us. <span className="text-neon">They come back.</span>
            </>
          }
          description={`Rated ${site.googleRating} stars across ${site.reviewCount}+ Google reviews — real words from real Indianapolis drivers.`}
        />

        <Reveal>
          <TestimonialCarousel />
        </Reveal>

        <div className="mt-10 flex justify-center">
          <Link
            href="/testimonials"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 transition-colors hover:text-white"
          >
            Read all reviews <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
