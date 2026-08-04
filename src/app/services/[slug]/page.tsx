import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Clock, Phone } from "lucide-react";
import { services } from "@/lib/data";
import { site } from "@/lib/site";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/reveal";
import { Img } from "@/components/ui/img";
import { Button } from "@/components/ui/button";
import { ServiceCard } from "@/components/ui/service-card";
import { CtaBand } from "@/components/sections/cta-band";
import { BookingSection } from "@/components/sections/booking-section";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `https://hortonsgarageindy.com/services/${service.slug}` },
    openGraph: { title: `${service.title} | ${site.name}`, description: service.description, images: [service.image] },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const related = services.filter((s) => s.slug !== slug).slice(0, 3);
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    provider: { "@type": "AutoRepair", name: site.legalName, telephone: site.phoneDisplay, address: site.address.street },
    areaServed: "Indianapolis, IN",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <PageHeader
        kicker={service.title}
        crumbs={[{ label: "Services", href: "/services" }, { label: service.title }]}
        title={
          <>
            {service.title.split(" ")[0]}{" "}
            <span className="text-neon">{service.title.split(" ").slice(1).join(" ") || "Service"}</span>
          </>
        }
        description={service.description}
      >
        <Reveal delay={0.3}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
            <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <Clock size={13} className="text-cyan-300" /> Est. {service.duration}
            </span>
            <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <Check size={13} className="text-cyan-300" /> Photo estimates
            </span>
            <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
              <Check size={13} className="text-cyan-300" /> NAPA-backed warranty
            </span>
          </div>
        </Reveal>
      </PageHeader>

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal>
              <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                <Img
                  src={service.image}
                  alt={`${service.title} at ${site.name} in Indianapolis`}
                  className="aspect-[4/3] w-full"
                  imgClassName="object-cover"
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04060b]/60 via-transparent to-transparent" />
                <div className="glass absolute bottom-5 left-5 rounded-2xl px-5 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">Est. duration</p>
                  <p className="mt-1 font-display text-lg font-semibold text-white">{service.duration}</p>
                </div>
              </div>
            </Reveal>

            <div>
              <Reveal>
                <h2 className="font-display text-3xl font-semibold text-white md:text-4xl">
                  Precision {service.title.toLowerCase()}, <span className="text-neon">Indianapolis-standard.</span>
                </h2>
              </Reveal>
              <div className="mt-6 space-y-4">
                {service.bullets.map((b, i) => (
                  <Reveal key={b} delay={0.08 + i * 0.07}>
                    <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-4">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-cyan-400/15 text-cyan-300">
                        <Check size={15} />
                      </span>
                      <p className="text-sm leading-relaxed text-platinum md:text-[15px]">{b}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={0.4}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button href="/contact#book">Book This Service</Button>
                  <Button href={`tel:${site.phone}`} variant="neon">
                    <Phone size={16} /> {site.phoneDisplay}
                  </Button>
                </div>
              </Reveal>
            </div>
          </div>

          <div className="mt-24">
            <SectionHeading
              kicker="What's included"
              title={
                <>
                  Covered, <span className="text-neon">end to end.</span>
                </>
              }
            />
            <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.features.map((f) => (
                <StaggerItem key={f}>
                  <div className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] p-5 transition-colors duration-500 hover:border-cyan-300/35">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300 transition-all duration-500 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.25)]">
                      <Check size={18} />
                    </span>
                    <span className="text-sm font-medium text-white">{f}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <SectionHeading kicker="Also under the lift" title={<>Related <span className="text-neon">services.</span></>} />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r, i) => (
              <StaggerItem key={r.slug}>
                <ServiceCard service={r} index={i} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <BookingSection compact />
      <CtaBand />
    </>
  );
}
