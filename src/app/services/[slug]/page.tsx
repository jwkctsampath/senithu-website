import { ServiceIllustration } from "@/components/ServiceIllustration";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { ServiceFAQ } from "@/components/ServiceFAQ";
import {
  COMPANY,
  SERVICES,
  getServiceBySlug,
  siteUrl,
} from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Not found" };

  const base = siteUrl();

  return {
    title: service.seoTitle,
    description: service.seoDescription,
    keywords: [...service.seoKeywords, COMPANY.name, "Sri Lanka"],
    alternates: { canonical: `${base}/services/${slug}` },
    openGraph: {
      title: service.seoTitle,
      description: service.seoDescription,
      url: `${base}/services/${slug}`,
      siteName: COMPANY.name,
      locale: "en_LK",
      type: "website",
      images: [
        {
          url: `${base}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: `${service.title} — ${COMPANY.name}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: service.seoTitle,
      description: service.seoDescription,
    },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const base = siteUrl();
  const serviceUrl = `${base}/services/${slug}`;

  const professionalServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: `${service.title} — ${COMPANY.name}`,
    description: service.description,
    url: serviceUrl,
    provider: {
      "@type": "Organization",
      name: COMPANY.name,
      url: base,
    },
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "No:295/A/1, Nedagamuwa",
      addressLocality: COMPANY.addressLocality,
      addressRegion: COMPANY.addressRegion,
      postalCode: COMPANY.postalCode,
      addressCountry: COMPANY.addressCountry,
    },
    telephone: COMPANY.phone,
    email: COMPANY.email,
    priceRange: COMPANY.priceRange,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: base },
      { "@type": "ListItem", position: 2, name: "Services", item: `${base}/#services` },
      { "@type": "ListItem", position: 3, name: service.title, item: serviceUrl },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const otherServices = SERVICES.filter((s) => s.slug !== slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <main id="main-content" className="flex-1">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mx-auto max-w-7xl px-5 pt-6 sm:px-8 lg:px-10">
          <ol className="flex items-center gap-1.5 text-[12px] text-slate-300">
            <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
            <li aria-hidden>/</li>
            <li><Link href="/#services" className="transition-colors hover:text-white">Services</Link></li>
            <li aria-hidden>/</li>
            <li className="text-slate-300">{service.title}</li>
          </ol>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden px-5 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12 lg:px-10">
          <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
            <div className="absolute left-1/2 top-[-10%] h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-cyan-500/[0.06] blur-[100px]" />
          </div>

          <div className="mx-auto max-w-7xl">
            <div className="grid gap-10 lg:grid-cols-5 lg:items-start lg:gap-14">
              <div className="lg:col-span-3">
                <ScrollReveal>
                  <div className="mb-5 text-cyan-400">
                    <ServiceIllustration slug={service.slug} />
                  </div>
                  <h1 className="font-[family-name:var(--font-display)] text-[clamp(2rem,4vw,3rem)] font-bold leading-[1.1] tracking-[-0.02em] text-white">
                    {service.title} in Sri Lanka
                  </h1>
                  <p className="mt-4 text-[16px] leading-relaxed text-slate-300">
                    {service.summary}
                  </p>
                  <p className="mt-5 text-[15px] leading-[1.7] text-slate-300">
                    {service.description}
                  </p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <Link
                      href="/#contact"
                      className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 to-cyan-500 px-7 py-3 text-[14px] font-semibold text-[var(--bg-primary)] shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/30 active:scale-[0.98]"
                    >
                      Get a free quote
                      <svg className="ml-2 h-4 w-4" viewBox="0 0 16 16" fill="none">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </Link>
                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] px-7 py-3 text-[14px] font-medium text-slate-300 transition-all hover:bg-white/[0.06] hover:text-white"
                    >
                      Call {COMPANY.phone}
                    </a>
                  </div>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-2">
                <ScrollReveal delay={0.06}>
                  <div className="space-y-3">
                    <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-300">
                      What&apos;s included
                    </p>
                    {service.highlights.map((h, i) => (
                      <div
                        key={h}
                        className="flex items-start gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-4 transition-all hover:border-cyan-500/15 hover:bg-white/[0.04]"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-cyan-500/10 text-[11px] font-semibold text-cyan-400">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <p className="text-[13px] leading-relaxed text-slate-300">
                          {h}
                        </p>
                      </div>
                    ))}
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        {service.faqs.length > 0 && (
          <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10" aria-labelledby={`faq-${slug}`}>
            <div className="mx-auto max-w-3xl">
              <ScrollReveal>
                <h2
                  id={`faq-${slug}`}
                  className="text-center font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl"
                >
                  {service.title} FAQ
                </h2>
              </ScrollReveal>
              <div className="mt-8 space-y-2">
                {service.faqs.map((faq, i) => (
                  <ScrollReveal key={faq.question} delay={i * 0.03}>
                    <ServiceFAQ question={faq.question} answer={faq.answer} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Other services */}
        <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-10" aria-labelledby="other-services">
          <div className="hr-glow mx-auto max-w-7xl" />
          <div className="mx-auto max-w-7xl pt-12">
            <ScrollReveal>
              <h2
                id="other-services"
                className="font-[family-name:var(--font-display)] text-xl font-bold text-white"
              >
                Explore our other services
              </h2>
            </ScrollReveal>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {otherServices.map((s) => (
                <Link
                  key={s.slug}
                  href={`/services/${s.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-white/[0.05] bg-white/[0.02] p-4 transition-all hover:border-cyan-500/15 hover:bg-white/[0.04]"
                >
                  <ServiceIllustration slug={s.slug} className="shrink-0" />
                  <div>
                    <p className="text-[14px] font-semibold text-white transition-colors group-hover:text-cyan-300">
                      {s.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-slate-300">{s.summary.slice(0, 60)}...</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
