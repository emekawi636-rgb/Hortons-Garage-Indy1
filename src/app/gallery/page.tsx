import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { GalleryGrid } from "@/components/ui/gallery-grid";
import { BeforeAfter } from "@/components/ui/before-after";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Inside the shop at Horton's Garage Indy — repairs, tire installations, diagnostics and workshop highlights from Indianapolis.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Inside the shop"
        crumbs={[{ label: "Gallery" }]}
        title={
          <>
            Proof, in <span className="text-neon">pictures.</span>
          </>
        }
        description="Filter by discipline, click any image for a full-screen view, and see the bays where your vehicle will be handled with care."
      />

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <GalleryGrid />
        </div>
      </section>

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-5xl">
          <SectionHeading
            kicker="Before / After"
            title={
              <>
                Drag to see the <span className="text-neon">difference.</span>
              </>
            }
            description="A quick look at the kind of transformation a precision alignment and fresh wheels delivers. Real results, real measurements."
          />
          <Reveal>
            <BeforeAfter />
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
