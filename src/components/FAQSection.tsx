"use client";

import { HOMEPAGE_FAQS } from "@/lib/site-config";
import Link from "next/link";
import { useState } from "react";
import { ScrollReveal } from "./motion/ScrollReveal";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="hr-glow mx-auto max-w-7xl" />

      <div className="mx-auto max-w-3xl pt-16 sm:pt-20">
        <ScrollReveal>
          <div className="text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-400">
              FAQ
            </p>
            <h2
              id="faq-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold tracking-[-0.02em] text-white sm:text-4xl"
            >
              Frequently asked questions
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-[15px] leading-relaxed text-slate-300">
              Everything you need to know about working with us. Can&apos;t find
              what you&apos;re looking for?{" "}
              <Link href="/#contact" className="text-cyan-400 underline underline-offset-2 hover:text-cyan-300">
                Get in touch
              </Link>.
            </p>
          </div>
        </ScrollReveal>

        <div className="mt-10 space-y-2" role="list">
          {HOMEPAGE_FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <ScrollReveal key={faq.question} delay={i * 0.03}>
                <div
                  role="listitem"
                  className="rounded-xl border border-white/[0.05] bg-white/[0.02] transition-all hover:border-white/[0.08]"
                >
                  <button
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <h3 className="text-[14px] font-semibold text-white">
                      {faq.question}
                    </h3>
                    <svg
                      className={`h-4 w-4 shrink-0 text-slate-300 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-200 ${isOpen ? "max-h-96 pb-4" : "max-h-0"}`}
                  >
                    <p className="px-5 text-[13px] leading-relaxed text-slate-300">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
