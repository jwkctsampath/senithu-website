import { COMPANY } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: `The page you're looking for doesn't exist. Return to ${COMPANY.name} homepage.`,
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-5 py-32 text-center">
      <p className="font-[family-name:var(--font-display)] text-7xl font-bold text-white/10">
        404
      </p>
      <h1 className="mt-6 font-[family-name:var(--font-display)] text-2xl font-semibold text-white">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-[15px] text-slate-500">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
        Try returning to our homepage.
      </p>
      <div className="mt-8 flex gap-3">
        <Link
          href="/"
          className="rounded-lg bg-gradient-to-r from-cyan-400 to-cyan-500 px-6 py-2.5 text-[14px] font-semibold text-[var(--bg-primary)]"
        >
          Back to home
        </Link>
        <Link
          href="/#contact"
          className="rounded-lg border border-white/[0.1] px-6 py-2.5 text-[14px] font-medium text-slate-300 transition-colors hover:text-white"
        >
          Contact us
        </Link>
      </div>
    </main>
  );
}
