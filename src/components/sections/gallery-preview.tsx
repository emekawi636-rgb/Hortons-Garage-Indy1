import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { img } from "@/lib/data";
import { Img } from "@/components/ui/img";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const shots = [
  { src: img("1503736334956-4c8f8e92946d"), alt: "Brake service in the workshop", span: "md:col-span-2 md:row-span-2" },
  { src: img("1558618666-fcd25c85cd64"), alt: "Tire mounting and balancing", span: "" },
  { src: img("1530046339160-ce3e530c7d2f"), alt: "Engine diagnostics", span: "" },
  { src: img("1486262715619-67b85e0b08d3"), alt: "Routine maintenance", span: "" },
  { src: img("1489824904134-891ab64532f1"), alt: "Workshop tooling", span: "" },
];

export function GalleryPreview() {
  return (
    <section className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="relative mx-auto max-w-7xl">
        <SectionHeading
          kicker="Inside the shop"
          title={
            <>
              Work you can <span className="text-neon">see, not just trust.</span>
            </>
          }
          description="Real bays, real lifts, real results. A curated look at the craft that keeps Indianapolis moving."
        />

        <div className="grid auto-rows-[180px] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[220px]">
          {shots.map((s, i) => (
            <Reveal key={s.src} delay={i * 0.07} className={s.span}>
              <div className="group relative h-full w-full overflow-hidden rounded-3xl border border-white/10">
                <Img src={s.src} alt={s.alt} className="h-full w-full" imgClassName="group-hover:scale-110" sizes="(min-width: 1024px) 25vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04060b]/85 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <p className="absolute bottom-4 left-5 right-5 translate-y-3 text-sm font-medium text-white opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {s.alt}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/gallery"
            className="group inline-flex items-center gap-3 rounded-full border border-white/12 bg-white/[0.03] px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-cyan-300/50 hover:shadow-[0_0_28px_rgba(0,229,255,0.18)]"
          >
            Explore The Full Gallery
            <ArrowUpRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
