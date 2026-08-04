import type { Metadata } from "next";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and protects your personal information.`,
  robots: { index: false, follow: true },
};

const sections: { h: string; p: string[] }[] = [
  {
    h: "1. Information we collect",
    p: [
      "When you use our website, request a quote, or book an appointment, we may collect the information you provide directly: your name, phone number, email address, vehicle details, and any message you send us.",
      "We may also automatically collect limited technical information such as your browser type, device type, and pages visited, used to improve the performance and security of this website.",
    ],
  },
  {
    h: "2. How we use your information",
    p: [
      "We use the information you provide to respond to your inquiries, schedule and confirm appointments, provide estimates and service updates, and send important communications about your vehicle.",
      "We do not sell, rent, or trade your personal information to third parties. Your details are never shared with advertisers or data brokers.",
    ],
  },
  {
    h: "3. Google Business Profile data",
    p: [
      `This website is connected to our public Google Business Profile. Your name and review may appear publicly on our reviews pages if you choose to review us on Google — this is governed by Google's own privacy and content policies.`,
    ],
  },
  {
    h: "4. Cookies and analytics",
    p: [
      "This website may use cookies and similar technologies to remember your preferences and to understand how visitors use the site so we can improve it.",
      "You can disable cookies in your browser settings at any time. Doing so may affect certain interactive features of the site.",
    ],
  },
  {
    h: "5. Data security",
    p: [
      "We take reasonable technical and organizational measures to protect your personal information from unauthorized access, alteration, or disclosure. No method of electronic transmission is 100% secure, and we cannot guarantee absolute security.",
    ],
  },
  {
    h: "6. Your rights",
    p: [
      "You have the right to request access to, correction of, or deletion of the personal information we hold about you. To exercise any of these rights, contact us using the details below and we will respond promptly.",
    ],
  },
  {
    h: "7. Changes to this policy",
    p: [
      "We may update this Privacy Policy from time to time. The latest version will always be posted on this page with an updated effective date.",
    ],
  },
  {
    h: "8. Contact us",
    p: [
      `If you have questions about this Privacy Policy or about how your information is handled, please contact us:`,
      `${site.legalName} · ${site.address.street}, ${site.address.city}, ${site.address.state} ${site.address.zip}`,
      `Phone: ${site.phoneDisplay} · Email: ${site.email}`,
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        kicker="Legal"
        crumbs={[{ label: "Privacy Policy" }]}
        title={
          <>
            Your data. <span className="text-neon">Straightforward.</span>
          </>
        }
        description="A plain-language explanation of what we collect, why, and how we protect it."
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
