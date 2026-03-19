"use client";

import { useState } from "react";

type Props = { question: string; answer: string };

export function ServiceFAQ({ question, answer }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-xl border border-white/[0.05] bg-white/[0.02] transition-all hover:border-white/[0.08]">
      <button
        type="button"
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <h3 className="text-[14px] font-semibold text-white">{question}</h3>
        <svg
          className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className={`overflow-hidden transition-all duration-200 ${open ? "max-h-96 pb-4" : "max-h-0"}`}>
        <p className="px-5 text-[13px] leading-relaxed text-slate-400">{answer}</p>
      </div>
    </div>
  );
}
