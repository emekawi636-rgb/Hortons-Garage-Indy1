import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { PageProviders } from "@/components/layout/page-providers";
import { site, url } from "@/lib/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hortonsgarageindy.com"),
  title: {
    default: `${site.name} | Auto Repair & Tire Service in Indianapolis, IN`,
    template: `%s | ${site.name}`,
  },
  description:
    "Rated 4.9★ on Google. Precision auto repair, tire service, brakes, diagnostics & oil changes at 1111 Nelson Avenue, Indianapolis. Honest photo estimates, NAPA AutoCare backed. Call (317) 690-3494.",
  keywords: [
    "auto repair Indianapolis",
    "tire shop Indianapolis",
    "mechanic 46203",
    "brake repair Indianapolis",
    "Horton's Garage Indy",
    "NAPA AutoCare Indianapolis",
    "oil change Indianapolis",
    "engine diagnostics Indianapolis",
  ],
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: url("/"),
    siteName: site.name,
    title: `${site.name} | Precision Auto Repair & Tires in Indianapolis`,
    description:
      "4.9★ rated auto repair and tire center in Indianapolis. Factory-grade diagnostics, photo estimates, NAPA-backed warranties.",
    images: [{ url: url("/opengraph-image.png"), width: 1200, height: 630, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Auto Repair & Tires, Indianapolis`,
    description: "Precision auto repair & tire service. Honest estimates, factory-grade diagnostics.",
    images: [url("/og.png")],
  },
  alternates: { canonical: url("/") },
  robots: { index: true, follow: true },
  icons: { icon: "/icon.svg", apple: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#04060b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["AutoRepair", "LocalBusiness"],
      "@id": url("/"),
      name: site.legalName,
      description:
        "Precision auto repair, tire service, brakes, diagnostics and maintenance in Indianapolis, IN. NAPA AutoCare center rated 4.9 stars on Google.",
      url: url("/"),
      telephone: site.phoneDisplay,
      email: site.email,
      image: [url("/og.png"), url("/logo.png")],
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.city,
        addressRegion: site.address.state,
        postalCode: site.address.zip,
        addressCountry: site.address.country,
      },
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
      hasMap: site.mapsUrl,
      foundingDate: String(site.founded),
      priceRange: "$$",
      currenciesAccepted: "USD",
      paymentAccepted: "Cash, Credit Card, Debit Card",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: String(site.googleRating),
        reviewCount: String(site.reviewCount),
        bestRating: "5",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
          opens: "08:00",
          closes: "18:00",
        },
      ],
      sameAs: [site.facebook],
      makesOffer: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Tire Services" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Brake Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Engine Diagnostics" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Oil Change" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Wheel Alignment" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Suspension" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Battery Replacement" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Fleet Services" } },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Do I need an appointment for repairs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Appointments are preferred so we can reserve a bay, but we keep capacity for walk-ins whenever possible — call ahead and we'll usually fit you in the same day.",
          },
        },
        {
          "@type": "Question",
          name: "Do you provide estimates before work begins?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Always. You receive a clear, itemized estimate with photos of anything we recommend, and no work happens without your approval.",
          },
        },
        {
          "@type": "Question",
          name: "Is there a warranty on repairs?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Our workmanship and parts are backed by our service warranty, and as a NAPA AutoCare center qualifying repairs are also supported through the national NAPA AutoCare warranty network.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrains.variable} h-full`}
    >
      <body className="min-h-full bg-void font-sans text-platinum">
        <Script id="jsonld" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        <PageProviders>{children}</PageProviders>
        <Footer />
      </body>
    </html>
  );
}
