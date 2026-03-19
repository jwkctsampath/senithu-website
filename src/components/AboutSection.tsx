import { COMPANY } from "@/lib/site-config";
import { ScrollReveal } from "./motion/ScrollReveal";

const metrics = [
  { value: "50+", label: "Projects shipped" },
  { value: "15+", label: "Enterprise clients" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "5+", label: "Years experience" },
];

const principles = [
  {
    title: "Transparent & agile delivery",
    desc: "Bi-weekly demos, shared project dashboards, and honest status reports. You'll never wonder what stage your project is at.",
  },
  {
    title: "Security-first engineering",
    desc: "OWASP-aligned development practices, dependency audits, penetration testing, and secure CI/CD deployment pipelines on every project.",
  },
  {
    title: "Performance & SEO optimization",
    desc: "Every build is measured against Google Core Web Vitals and Lighthouse benchmarks to ensure fast load times and top search rankings.",
  },
  {
    title: "Post-launch support & maintenance",
    desc: "We don't disappear after launch. Ongoing bug fixes, feature updates, performance monitoring, and 24/7 uptime alerts are available.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative px-5 py-16 sm:px-8 sm:py-20 lg:px-10"
    >
      <div className="hr-glow mx-auto max-w-7xl" />

      <div className="mx-auto max-w-7xl pt-16 sm:pt-20">
        {/* Metrics strip */}
        <ScrollReveal>
          <div className="overflow-hidden rounded-xl border border-white/[0.06] bg-gradient-to-r from-cyan-500/[0.06] via-white/[0.03] to-violet-500/[0.04]">
            <div className="grid grid-cols-2 sm:grid-cols-4">
              {metrics.map((m, i) => (
                <div key={m.label} className={`px-5 py-6 text-center ${i > 0 ? "border-l border-white/[0.04]" : ""}`}>
                  <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-white sm:text-3xl">
                    {m.value}
                  </p>
                  <p className="mt-1 text-[12px] text-slate-300">{m.label}</p>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>

        {/* Two-column content */}
        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <ScrollReveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-400">
              About {COMPANY.shortName}
            </p>
            <h2
              id="about-heading"
              className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold tracking-[-0.02em] text-white sm:text-3xl"
            >
              Sri Lanka&apos;s trusted software development partner
            </h2>
            <p className="mt-4 text-[15px] leading-[1.7] text-slate-300">
              Founded in {COMPANY.foundingYear} and headquartered in{" "}
              {COMPANY.addressLocality}, {COMPANY.name} partners with
              startups and established enterprises across Sri Lanka, India,
              the Middle East, and beyond. We combine deep technical expertise
              with transparent project management to deliver software that
              works — on time and within budget.
            </p>
            <p className="mt-3 text-[14px] leading-[1.7] text-slate-300">
              Our six core service areas — custom software, web development,
              mobile apps, SaaS platforms, email solutions, and managed
              hosting — give our clients a single technology partner for their
              entire digital stack. Every engagement starts with a free
              discovery call and ends with post-launch support.
            </p>

            {/* Quote */}
            <div className="mt-8 rounded-lg border-l-2 border-cyan-500/40 bg-white/[0.03] py-4 pl-5 pr-5">
              <blockquote className="text-[14px] font-medium italic leading-relaxed text-slate-300">
                &ldquo;We treat every engagement as a partnership — your
                reputation and ours move together in production. Quality is
                never negotiable.&rdquo;
              </blockquote>
              <p className="mt-2 text-[12px] font-medium text-slate-300">
                — {COMPANY.name} Engineering Team
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.08}>
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-400">
              Why choose us
            </p>
            <div className="space-y-3">
              {principles.map((p, i) => (
                <div
                  key={p.title}
                  className="group rounded-xl border border-white/[0.05] bg-white/[0.02] p-5 transition-all hover:border-cyan-500/15 hover:bg-white/[0.04]"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-cyan-500/10 font-[family-name:var(--font-display)] text-xs font-semibold text-cyan-400">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-[14px] font-semibold text-white">
                        {p.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-slate-300">
                        {p.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
