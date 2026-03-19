import { COMPANY } from "@/lib/site-config";
import { ScrollReveal } from "./motion/ScrollReveal";
import { GoogleMap } from "./GoogleMap";
import { QuoteForm } from "./QuoteForm";

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="hr-glow mx-auto max-w-7xl" />

      <div className="mx-auto max-w-7xl pt-16 sm:pt-20">
        <ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-400">
                Contact us
              </p>
              <h2
                id="contact-heading"
                className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl"
              >
                Start your project today
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-slate-300">
              Tell us about your project and timeline. We&apos;ll send a
              detailed proposal with cost estimates within 24 hours — no
              obligation.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-5 lg:gap-10">
          <ScrollReveal delay={0.04} className="lg:col-span-3">
            <QuoteForm />
          </ScrollReveal>

          <ScrollReveal delay={0.08} className="lg:col-span-2">
            <div className="space-y-3">
              {/* Contact card */}
              <div className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-5">
                <h3 className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-300">
                  Contact details
                </h3>
                <address className="mt-3 space-y-2.5 not-italic text-[13px]">
                  <p className="flex items-start gap-2 text-slate-300">
                    <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 1C5.24 1 3 3.13 3 5.75 3 9.5 8 15 8 15s5-5.5 5-9.25C13 3.13 10.76 1 8 1z" stroke="currentColor" strokeWidth="1.2" /><circle cx="8" cy="5.5" r="1.5" stroke="currentColor" strokeWidth="1.2" /></svg>
                    {COMPANY.address}
                  </p>
                  <div className="h-px bg-white/[0.04]" />
                  <p className="flex items-center gap-2">
                    <svg className="h-3.5 w-3.5 shrink-0 text-slate-300" viewBox="0 0 16 16" fill="none" aria-hidden="true"><rect x="2" y="3" width="12" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" /><path d="M2 5l6 4 6-4" stroke="currentColor" strokeWidth="1.2" /></svg>
                    <a href={COMPANY.emailHref} className="text-slate-300 transition-colors hover:text-cyan-300">
                      {COMPANY.email}
                    </a>
                  </p>
                  <p className="flex items-center gap-2">
                    <svg className="h-3.5 w-3.5 shrink-0 text-slate-300" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M5.5 2h-2A1.5 1.5 0 002 3.5v1C2 10.4 5.6 14 11.5 14h1a1.5 1.5 0 001.5-1.5v-2l-3-1.5-1 1.5a7 7 0 01-4-4L7.5 5.5 6 2.5z" stroke="currentColor" strokeWidth="1.2" /></svg>
                    <a href={COMPANY.phoneHref} className="text-slate-300 transition-colors hover:text-cyan-300">
                      {COMPANY.phone}
                    </a>
                  </p>
                </address>
              </div>

              {/* Trust cards */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { val: "< 24h", label: "Response time" },
                  { val: "Free", label: "Initial consultation" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 text-center">
                    <p className="font-[family-name:var(--font-display)] text-lg font-bold text-cyan-400">
                      {item.val}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-xl border border-white/[0.06]">
                <GoogleMap />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
