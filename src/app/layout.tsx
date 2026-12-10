import type { Metadata, Viewport } from "next";
import {
  Big_Shoulders,
  Instrument_Sans,
  Instrument_Serif,
} from "next/font/google";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const bigShoulders = Big_Shoulders({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-big-shoulders",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mainulislamanik.vercel.app"),
  title: portfolioData.identity.metaTitle,
  description: portfolioData.identity.metaDescription,
  authors: [{ name: portfolioData.identity.fullName }],
  keywords: [
    "Mainul Islam Anik",
    "Key Account Manager",
    "Business Development",
    "Sales Executive",
    "Be-Up Tech Agency",
    "Betopia Group",
    "University of Dhaka",
    "Dhaka",
    "IT & Tech Services",
  ],
  openGraph: {
    title: portfolioData.identity.metaTitle,
    description: portfolioData.identity.metaDescription,
    url: "https://mainulislamanik.vercel.app",
    siteName: "Mainul Islam Anik",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: portfolioData.identity.metaTitle,
    description: portfolioData.identity.metaDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: portfolioData.identity.fullName,
    jobTitle: portfolioData.identity.title,
    description: portfolioData.identity.heroBio,
    worksFor: {
      "@type": "Organization",
      name: portfolioData.identity.company,
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Dhaka",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dhaka",
      addressCountry: "Bangladesh",
    },
    email: `mailto:${portfolioData.contact.email}`,
    sameAs: [portfolioData.contact.linkedinUrl],
  };

  return (
    <html
      lang="en"
      className={`${bigShoulders.variable} ${instrumentSerif.variable} ${instrumentSans.variable}`}
    >
      <body className="min-h-[100svh] bg-[#0B0F19] text-[#F8FAFC] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div aria-hidden="true" className="editorial-film-grain" />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
