import { site } from "@/lib/site";
import { BookingForm } from "@/components/ui/booking-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";

export function BookingSection({ compact = false }: { compact?: boolean }) {
  return (
    <section id="book" className="relative px-5 py-24 md:px-8 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-24 h-[380px] w-[720px] -translate-x-1/2 rounded-full bg-cyan-400/8 blur-[140px]" />
      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          kicker="Book your appointment"
          title={
            <>
              Four steps. Under two minutes. <span className="text-neon">You&apos;re in.</span>
            </>
          }
          description="Pick your service, tell us about your vehicle, choose a time that works, and we'll confirm personally. Prefer to talk? Call the shop directly."
        />

        <Reveal>
          <BookingForm />
        </Reveal>

        {!compact && (
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: "calendar", k: "Flexible", v: "Same-week appointments" },
              { icon: "message-circle", k: "Confirm", v: "Personal text/phone confirmation" },
              { icon: "wrench", k: "Ready", v: `NAPA AutoCare backed · ${site.phoneDisplay}` },
            ].map((c) => (
              <Reveal key={c.k} delay={0.1}>
                <div className="glass flex items-center gap-4 rounded-2xl px-5 py-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">
                    <Icon name={c.icon} size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-steel">{c.k}</p>
                    <p className="mt-0.5 text-sm font-medium text-white">{c.v}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
