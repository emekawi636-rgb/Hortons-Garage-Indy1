import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";
import { ServiceCard } from "@/components/ui/service-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Stagger, StaggerItem } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

export function ServicesShowcase({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section id="services" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute right-0 top-40 h-[380px] w-[380px] rounded-full bg-blue-600/8 blur-[130px]" />
      <div className="relative mx-auto max-w-7xl">
        {showHeading && (
          <SectionHeading
            kicker="What we do"
            title={
              <>
                Engineered service, <span className="text-neon">not just repairs.</span>
              </>
            }
            description="Eight core disciplines, one obsession: doing it right the first time. Every bay runs on factory specs, real measurements and zero pressure."
          />
        )}

        <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, i) => (
            <StaggerItem key={service.slug}>
              <ServiceCard service={service} index={i} />
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 flex justify-center">
          <Button href="/services" variant="outline" size="lg">
            View All Services <ArrowRight size={16} />
          </Button>
        </div>
      </div>
    </section>
  );
}
