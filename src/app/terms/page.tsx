import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of use for the ${site.name} website and services.`,
  robots: { index: false, follow: true },
};

const sections: { h: string; p: string[] }[] = [
  {
    h: "1. Agreement to terms",
    p: [
      `By accessing or using the ${site.name} website ("Site"), you agree to be bound by these Terms of Service. If you do not agree, please do not use the Site or our services.`,
    ],
  },
  {
    h: "2. Services and estimates",
    p: [
      "All automotive services are performed at 1111 Nelson Avenue, Indianapolis, Indiana. Estimates provided on the Site or by phone are good-faith estimates and may vary based on the actual condition of your vehicle once inspected.",
      "No repair work begins without your written approval of a final itemized estimate, unless you have requested emergency or approved-prior work.",
    ],
  },
  {
    h: "3. Scheduling and cancellations",
    p: [
      "Appointments are subject to technician and bay availability. We ask for at least 2 hours' notice to reschedule or cancel an appointment so we can offer the slot to another driver. Repeated no-shows may be subject to a scheduling fee.",
    ],
  },
  {
    h: "4. Vehicle care and liability",
    p: [
      "While your vehicle is in our care we will take reasonable steps to protect it. We are not responsible for damage caused by pre-existing conditions, latent defects, severe weather, or acts of nature. Customer property left in vehicles is left at the owner's risk.",
      "Vehicles left beyond agreed pickup dates may incur storage charges. We will attempt to contact you before any storage charge is applied.",
    ],
  },
  {
    h: "5. Warranty",
    p: [
      "Our workmanship and the parts we install are covered by our service warranty. As a NAPA AutoCare center, qualifying repairs are also supported through the national NAPA AutoCare warranty network. Warranty details are provided with your invoice.",
    ],
  },
  {
    h: "6. Payment",
    p: [
      "We accept cash, major credit cards, and debit cards. Payment is due at time of service unless otherwise agreed in writing. A $10 repeat-customer credit coin may be offered at our discretion and has no cash value.",
    ],
  },
  {
    h: "7. Website content and accuracy",
    p: [
      "We make every effort to keep the Site accurate and up to date, but service descriptions, durations, and other information are provided \"as is\" and may change without notice. We are not liable for any errors or omissions.",
    ],
  },
  {
    h: "8. Limitation of liability",
    p: [
      "To the fullest extent permitted by law, the Site and its operators shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Site or our services.",
    ],
  },
  {
    h: "9. Governing law",
    p: [
      "These Terms are governed by the laws of the State of Indiana, without regard to conflict-of-law principles. Any disputes shall be resolved in the courts located in Marion County, Indiana.",
    ],
  },
  {
    h: "10. Contact",
    p: [
      `Questions about these Terms? Contact us at ${site.phoneDisplay} or ${site.email}, or visit us at ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHeader
        kicker="Legal"
        crumbs={[{ label: "Terms of Service" }]}
        title={
          <>
            The fine print, <span className="text-neon">minus the fog.</span>
          </>
        }
        description="Clear terms for using our website and services."
      />
      <section className="relative px-5 pb-24 md:px-8 md:pb-32">
        <div className="relative mx-auto max-w-3xl space-y-10">
          <Reveal>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-steel">Effective date: January 1, 2026</p>
          </Reveal>
          {sections.map((s, i) => (
            <Reveal key={s.h} delay={i * 0.03}>
              <div>
                <h2 className="font-display text-xl font-semibold text-white md:text-2xl">{s.h}</h2>
                {s.p.map((para, j) => (
                  <p key={j} className="mt-3 text-sm leading-relaxed text-steel md:text-[15px]">
                    {para}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
