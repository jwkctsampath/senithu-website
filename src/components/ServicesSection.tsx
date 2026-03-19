import { SERVICES } from "@/lib/site-config";
import Link from "next/link";
import { ScrollReveal } from "./motion/ScrollReveal";
import { ServiceIllustration } from "./ServiceIllustration";

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="hr-glow mx-auto max-w-7xl" />

      <div className="mx-auto max-w-7xl pt-16 sm:pt-20">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-400">
                Our services
              </p>
              <h2
                id="services-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl"
              >
                End-to-end digital solutions
              </h2>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-slate-400">
              From custom enterprise software to managed cloud hosting — six
              core disciplines under one roof. Every project includes free
              consultation and post-launch support.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.slug} delay={i * 0.04}>
              <Link href={`/services/${service.slug}`} className="group block h-full">
                <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.05] bg-gradient-to-b from-white/[0.04] to-white/[0.01] p-6 transition-all duration-300 hover:border-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/5">
                  <div className="flex items-start justify-between">
                    <ServiceIllustration slug={service.slug} />
                    <svg className="h-4 w-4 text-slate-500 transition-all group-hover:translate-x-0.5 group-hover:text-cyan-400" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="mt-4 font-[family-name:var(--font-display)] text-[16px] font-semibold text-white transition-colors group-hover:text-cyan-300">
                    {service.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-relaxed text-slate-400">
                    {service.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center text-[12px] font-medium text-cyan-400/0 transition-all group-hover:text-cyan-400">
                    Learn more about {service.title.toLowerCase()}
                  </span>
                </article>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
