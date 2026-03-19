import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { COMPANY, SEO_KEYWORDS, siteUrl } from "@/lib/site-config";
import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const baseUrl = siteUrl();

export const viewport: Viewport = {
  themeColor: "#04080f",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: `${COMPANY.name} | Best Software Development & IT Solutions Sri Lanka`,
    template: `%s | ${COMPANY.name}`,
  },
  description: COMPANY.description,
  keywords: [...SEO_KEYWORDS],
  authors: [{ name: COMPANY.name, url: baseUrl }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  category: "technology",
  openGraph: {
    type: "website",
    locale: "en_LK",
    url: baseUrl,
    siteName: COMPANY.name,
    title: `${COMPANY.name} — Enterprise Software & IT Solutions Sri Lanka`,
    description: COMPANY.description,
    images: [
      {
        url: `${baseUrl}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: `${COMPANY.name} — ${COMPANY.tagline}`,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — Software & IT Solutions Sri Lanka`,
    description: COMPANY.description,
    images: [`${baseUrl}/opengraph-image`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
  verification: {
    // Add IDs when available
    // google: "your-google-verification-id",
    // yandex: "your-yandex-verification-id",
  },
  other: {
    "geo.region": "LK-1",
    "geo.placename": COMPANY.addressLocality,
    "geo.position": `${COMPANY.geo.lat};${COMPANY.geo.lng}`,
    ICBM: `${COMPANY.geo.lat}, ${COMPANY.geo.lng}`,
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${baseUrl}/#organization`,
  name: COMPANY.name,
  alternateName: COMPANY.shortName,
  description: COMPANY.description,
  url: baseUrl,
  logo: `${baseUrl}/icon`,
  email: COMPANY.email,
  telephone: COMPANY.phone,
  foundingDate: String(COMPANY.foundingYear),
  priceRange: COMPANY.priceRange,
  address: {
    "@type": "PostalAddress",
    streetAddress: "No:295/A/1, Nedagamuwa",
    addressLocality: COMPANY.addressLocality,
    addressRegion: COMPANY.addressRegion,
    postalCode: COMPANY.postalCode,
    addressCountry: COMPANY.addressCountry,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: COMPANY.geo.lat,
    longitude: COMPANY.geo.lng,
  },
  areaServed: [
    { "@type": "Country", name: "Sri Lanka" },
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
    { "@type": "Country", name: "United Kingdom" },
    { "@type": "Country", name: "Australia" },
  ],
  serviceType: [
    "Software Development",
    "Website Development",
    "Mobile App Development",
    "SaaS Application Development",
    "Email Solutions",
    "Web Hosting",
  ],
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "18:00",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: COMPANY.phone,
    contactType: "customer service",
    email: COMPANY.email,
    availableLanguage: ["English", "Sinhala", "Tamil"],
  },
  sameAs: [] as string[],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  name: COMPANY.name,
  url: baseUrl,
  publisher: { "@id": `${baseUrl}/#organization` },
  inLanguage: "en",
  potentialAction: {
    "@type": "SearchAction",
    target: `${baseUrl}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <link rel="dns-prefetch" href="//maps.googleapis.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" crossOrigin="anonymous" />
      </head>
      <body className="grain flex min-h-full flex-col bg-[var(--bg-primary)] font-[family-name:var(--font-body)] text-[var(--foreground)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-cyan-500 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
