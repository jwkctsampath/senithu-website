import type { ReactNode } from "react";

type Props = { slug: string; className?: string };

const icons: Record<string, ReactNode> = {
  "software-development": (
    <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
      <rect x="4" y="8" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 20l-4 4 4 4M32 20l4 4-4 4M22 30l4-12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 40h40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "website-development": (
    <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
      <rect x="4" y="6" width="40" height="30" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 14h40" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="10" r="1.5" fill="currentColor" opacity="0.5" />
      <circle cx="14" cy="10" r="1.5" fill="currentColor" opacity="0.5" />
      <circle cx="19" cy="10" r="1.5" fill="currentColor" opacity="0.5" />
      <rect x="10" y="20" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
      <path d="M28 20h10M28 24h8M28 28h6" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
      <path d="M16 40h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
  "mobile-app-development": (
    <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
      <rect x="12" y="4" width="24" height="40" rx="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M20 8h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />
      <circle cx="24" cy="38" r="2" stroke="currentColor" strokeWidth="1.2" />
      <rect x="16" y="14" width="16" height="18" rx="2" stroke="currentColor" strokeWidth="1" opacity="0.3" />
    </svg>
  ),
  "saas-application-development": (
    <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
      <path d="M12 36V20a4 4 0 014-4h16a4 4 0 014 4v16" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 36h32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="24" cy="8" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M24 12v4M18 26h12M18 30h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  ),
  "email-solutions": (
    <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
      <rect x="4" y="10" width="40" height="28" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M4 16l20 12 20-12" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" opacity="0.7" />
      <path d="M4 34l14-10M44 34L30 24" stroke="currentColor" strokeWidth="1.2" opacity="0.3" />
    </svg>
  ),
  "web-hosting": (
    <svg viewBox="0 0 48 48" fill="none" className="h-10 w-10">
      <rect x="8" y="4" width="32" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="18" width="32" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="32" width="32" height="12" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="14" cy="10" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="14" cy="24" r="2" fill="currentColor" opacity="0.5" />
      <circle cx="14" cy="38" r="2" fill="currentColor" opacity="0.5" />
      <path d="M22 10h12M22 24h10M22 38h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
    </svg>
  ),
};

export function ServiceIllustration({ slug, className = "" }: Props) {
  const icon = icons[slug];
  if (!icon) return null;

  return (
    <div className={`text-cyan-400 ${className}`}>
      {icon}
    </div>
  );
}
