import type { Metadata } from "next";
import { Siren } from "lucide-react";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { ContactForm } from "@/components/ui/contact-form";
import { BookingSection } from "@/components/sections/booking-section";
import { CtaBand } from "@/components/sections/cta-band";
import { Icon, FacebookIcon } from "@/components/ui/icon";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Directions",
  description: `Contact Horton's Garage Indy at 1111 Nelson Avenue, Indianapolis. Call ${site.phoneDisplay}. Mon–Fri 8AM–6PM. Book online or stop by.`,
};

const cards = [
  {
    icon: "phone",
    title: "Call the shop",
    lines: [site.phoneDisplay],
    href: `tel:${site.phone}`,
    cta: "Tap to call",
  },
  {
    icon: "mail",
    title: "Email us",
    lines: [site.email],
    href: `mailto:${site.email}`,
    cta: "Send a message",
  },
  {
    icon: "map-pin",
    title: "Find us",
    lines: [`${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`],
    href: site.mapsUrl,
    cta: "Get directions",
  },
  {
    icon: "clock",
    title: "Hours",
    lines: ["Mon – Fri · 8:00 AM – 6:00 PM", "Sat · Sun · Closed"],
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        kicker="Contact & directions"
        crumbs={[{ label: "Contact" }]}
        title={
          <>
            Let&apos;s get your vehicle <span className="text-neon">booked in.</span>
          </>
        }
        description="Call, email, or use the quick form below. We reply fast — and a technician, not a call center, will be on the other end."
      />

      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-7xl">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06}>
                <a
                  href={c.href ?? "#"}
                  target={c.href?.startsWith("http") ? "_blank" : undefined}
                  rel={c.href?.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group block h-full"
                >
                  <div className="card-sheen flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.025] p-6 transition-colors duration-500 hover:border-cyan-300/35">
                    <span className="grid h-12 w-12 place-items-center rounded-xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-300 transition-all duration-500 group-hover:shadow-[0_0_24px_rgba(0,229,255,0.25)]">
                      <Icon name={c.icon} size={22} />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold text-white">{c.title}</h3>
                    <div className="mt-2 flex-1 space-y-1">
                      {c.lines.map((l) => (
                        <p key={l} className="break-words text-sm text-steel">
                          {l}
                        </p>
                      ))}
                    </div>
                    {c.cta && <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">{c.cta} →</p>}
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="glass h-full overflow-hidden rounded-[28px] p-8 md:p-10">
                <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">Send us a message</h2>
                <p className="mt-2 mb-8 text-sm text-steel">
                  We&apos;ll get back to you during business hours — usually within the hour.
                </p>
                <ContactForm />
              </div>
            </Reveal>

            <div className="flex flex-col gap-5">
              <Reveal delay={0.1}>
                <div className="relative overflow-hidden rounded-[28px] border border-white/10">
                  <iframe
                    title={`Map — ${site.name}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(`${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`)}&output=embed`}
                    className="h-[340px] w-full grayscale-[0.4] contrast-[1.05] invert-[0.88] hue-rotate-180"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-cyan-300/15" />
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="glass flex items-center gap-4 rounded-3xl p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-crimson/30 bg-crimson/10 text-crimson">
                    <Siren size={22} />
                  </span>
                  <div>
                    <p className="font-display text-base font-semibold text-white">Towing &amp; roadside available</p>
                    <p className="mt-1 text-sm leading-relaxed text-steel">
                      Stranded? Our affiliated towing &amp; recovery service covers the Indianapolis area. Call us and
                      we&apos;ll get you in.
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.24}>
                <div className="glass flex items-center justify-between gap-4 rounded-3xl p-6">
                  <div>
                    <p className="font-display text-base font-semibold text-white">Follow the shop</p>
                    <p className="mt-1 text-sm text-steel">Repairs, builds &amp; behind-the-scenes.</p>
                  </div>
                  <a
                    href={site.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-cyan-300/30 bg-cyan-400/10 text-cyan-300 transition-all hover:shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                    aria-label="Facebook"
                  >
                    <FacebookIcon size={20} />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <BookingSection />
      <CtaBand />
    </>
  );
}
