"use client";

import { COMPANY } from "@/lib/site-config";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";

const ANIM = { ease: [0.16, 1, 0.3, 1] as const, duration: 0.9 };

export function Hero() {
  const reduce = useReducedMotion();

  const initial = reduce ? false : { opacity: 0, y: 24 };
  const animate = { opacity: 1, y: 0 };
  const t = (delay: number) => ({
    ...ANIM,
    duration: reduce ? 0 : ANIM.duration,
    delay: reduce ? 0 : delay,
  });

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden"
    >
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="absolute left-1/2 top-[-15%] h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-cyan-500/[0.08] blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-5%] h-80 w-80 rounded-full bg-violet-500/[0.06] blur-[80px]" />
        <div className="absolute bottom-0 left-[10%] h-64 w-64 rounded-full bg-sky-500/[0.06] blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-14 sm:px-8 sm:pb-20 sm:pt-20 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-5 lg:gap-12">
          {/* Left — copy */}
          <div className="lg:col-span-3">
            <motion.div
              initial={initial}
              animate={animate}
              transition={t(0)}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.04] px-3.5 py-1.5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
              <span className="text-[12px] font-medium tracking-wide text-slate-300">
                #1 Software Development Partner in Sri Lanka
              </span>
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={initial}
              animate={animate}
              transition={t(0.06)}
              className="mt-6 font-[family-name:var(--font-display)] text-[clamp(2.2rem,5vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white"
            >
              Custom Software &amp;
              <br />
              IT Solutions that{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-400 bg-clip-text text-transparent">
                drive growth
              </span>
            </motion.h1>

            <motion.p
              initial={initial}
              animate={animate}
              transition={t(0.12)}
              className="mt-5 max-w-lg text-[16px] leading-relaxed text-slate-300"
            >
              {COMPANY.name} is Sri Lanka&apos;s trusted enterprise technology
              partner. We design, develop, and deploy custom software, websites,
              mobile apps, SaaS platforms, and managed hosting solutions that
              help businesses scale faster.
            </motion.p>

            <motion.div
              initial={initial}
              animate={animate}
              transition={t(0.18)}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-cyan-400 to-cyan-500 px-7 py-3 text-[14px] font-semibold text-[var(--bg-primary)] shadow-lg shadow-cyan-500/20 transition-all hover:shadow-cyan-500/30 active:scale-[0.98]"
              >
                Get a free quote
                <svg className="ml-2 h-4 w-4" viewBox="0 0 16 16" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link
                href="/#services"
                className="inline-flex items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.03] px-7 py-3 text-[14px] font-medium text-slate-300 transition-all hover:bg-white/[0.06] hover:text-white"
              >
                Explore our services
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={initial}
              animate={animate}
              transition={t(0.24)}
              className="mt-8 flex flex-wrap items-center gap-4 text-[12px] text-slate-300"
            >
              <span className="flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-emerald-400" viewBox="0 0 16 16" fill="none"><path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Free consultation
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-emerald-400" viewBox="0 0 16 16" fill="none"><path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                No hidden fees
              </span>
              <span className="flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5 text-emerald-400" viewBox="0 0 16 16" fill="none"><path d="M4 8l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Post-launch support
              </span>
            </motion.div>
          </div>

          {/* Right — stat cards */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={t(0.15)}
            className="lg:col-span-2"
          >
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: "50+", label: "Projects delivered", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
                { value: "99.9%", label: "Uptime guarantee", icon: "M13 10V3L4 14h7v7l9-11h-7z" },
                { value: "24/7", label: "Support & monitoring", icon: "M18.364 5.636a9 9 0 010 12.728M15.536 8.464a5 5 0 010 7.072M12 12h.01" },
                { value: "5+", label: "Years of experience", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="group rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 transition-all hover:border-cyan-500/20 hover:bg-white/[0.05]"
                >
                  <svg className="mb-3 h-5 w-5 text-cyan-400/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d={stat.icon} />
                  </svg>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[12px] text-slate-300">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/[0.06] bg-white/[0.03] px-4 py-3">
              <div className="flex -space-x-2">
                {["SE", "DV", "PM"].map((label) => (
                  <div
                    key={label}
                    className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--bg-primary)] bg-gradient-to-br from-cyan-500/80 to-sky-600/80 text-[9px] font-bold text-white"
                  >
                    {label}
                  </div>
                ))}
              </div>
              <p className="text-[12px] text-slate-300">
                Dedicated engineering teams for every project
              </p>
            </div>
          </motion.div>
        </div>

        {/* Tech stack */}
        <motion.div
          initial={initial}
          animate={animate}
          transition={t(0.25)}
          className="mt-14 rounded-xl border border-white/[0.04] bg-white/[0.02] px-6 py-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-500">
              Technologies we use
            </span>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {[
                "Next.js & React",
                "Flutter & Swift",
                "Node.js & .NET",
                "AWS & Azure",
                "PostgreSQL & MongoDB",
                "Docker & Kubernetes",
              ].map((tech) => (
                <span key={tech} className="text-[12px] font-medium text-slate-300">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
