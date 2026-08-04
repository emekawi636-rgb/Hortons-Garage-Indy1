import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { ServicesShowcase } from "@/components/sections/services-showcase";
import { ProcessSection } from "@/components/sections/process-section";
import { BookingSection } from "@/components/sections/booking-section";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Tire services, brakes, engine diagnostics, oil changes, alignment, suspension, batteries and fleet programs in Indianapolis. Honest estimates, NAPA-backed warranty.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        kicker="Full service menu"
        crumbs={[{ label: "Services" }]}
        title={
          <>
            Every system. <span className="text-neon">One standard.</span>
          </>
        }
        description="From routine maintenance to complex diagnostics, each service is performed to factory specifications with transparent, photo-backed estimates."
      />
      <ServicesShowcase showHeading={false} />
      <ProcessSection />
      <BookingSection />
      <CtaBand />
    </>
  );
}
