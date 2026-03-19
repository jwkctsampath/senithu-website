import { COMPANY, SERVICES } from "@/lib/site-config";
import Link from "next/link";

export function SiteFooter() {
  return (
    <footer
      role="contentinfo"
      className="px-5 pb-8 pt-14 sm:px-8 lg:px-10"
    >
      <div className="hr-glow mx-auto max-w-7xl" />

      <div className="mx-auto max-w-7xl pt-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link href="/" className="group flex items-center gap-2.5" aria-label={`${COMPANY.name} — Home`}>
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-cyan-400 to-cyan-600 text-[10px] font-bold text-[var(--bg-primary)]">
                S
              </div>
              <span className="font-[family-name:var(--font-display)] text-[14px] font-semibold text-white">
                {COMPANY.shortName}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-[12px] leading-relaxed text-slate-300">
              {COMPANY.description.slice(0, 150)}...
            </p>
          </div>

          <nav aria-label="Services">
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-300">
              Services
            </p>
            <ul className="mt-3 space-y-2">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="text-[12px] text-slate-300 transition-colors hover:text-white"
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-300">
              Company
            </p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/#about" className="text-[12px] text-slate-300 transition-colors hover:text-white">
                  About us
                </Link>
              </li>
              <li>
                <Link href="/#services" className="text-[12px] text-slate-300 transition-colors hover:text-white">
                  Our services
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="text-[12px] text-slate-300 transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="text-[12px] text-slate-300 transition-colors hover:text-white">
                  Get a quote
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.15em] text-slate-300">
              Contact
            </p>
            <address className="mt-3 space-y-2 not-italic text-[12px]">
              <p className="text-slate-300">{COMPANY.address}</p>
              <p>
                <a href={COMPANY.phoneHref} className="text-slate-300 transition-colors hover:text-white">
                  {COMPANY.phone}
                </a>
              </p>
              <p>
                <a href={COMPANY.emailHref} className="text-slate-300 transition-colors hover:text-white">
                  {COMPANY.email}
                </a>
              </p>
            </address>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/[0.04] pt-6 text-[11px] text-slate-500 sm:flex-row sm:justify-between">
          <span>&copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</span>
          <span>Software development &amp; IT solutions &middot; {COMPANY.addressLocality}, Sri Lanka</span>
        </div>
      </div>
    </footer>
  );
}
