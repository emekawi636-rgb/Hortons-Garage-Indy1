import { Hero } from "@/components/sections/hero";
import { Marquee } from "@/components/ui/marquee";
import { makesMarquee } from "@/lib/data";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { AboutPreview } from "@/components/sections/about-preview";
import { StatsBand } from "@/components/sections/stats-band";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { ProcessSection } from "@/components/sections/process-section";
import { GalleryPreview } from "@/components/sections/gallery-preview";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { BookingSection } from "@/components/sections/booking-section";
import { FaqSection } from "@/components/sections/faq-section";
import { BlogTeaser } from "@/components/sections/blog-teaser";
import { CtaBand } from "@/components/sections/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative py-8">
        <Marquee items={makesMarquee} />
      </div>
      <ServicesShowcase />
      <AboutPreview />
      <StatsBand />
      <WhyChooseUs />
      <ProcessSection />
      <GalleryPreview />
      <TestimonialsSection />
      <BookingSection />
      <FaqSection />
      <BlogTeaser />
      <CtaBand />
    </>
  );
}
