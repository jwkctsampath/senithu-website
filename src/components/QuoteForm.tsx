"use client";

import { SERVICES } from "@/lib/site-config";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

type FieldErrors = Partial<Record<string, string>>;

const initial = {
  name: "",
  email: "",
  phone: "",
  company: "",
  service: "",
  message: "",
  website: "",
};

export function QuoteForm() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle"
  );
  const [serverMessage, setServerMessage] = useState("");

  function validate(): boolean {
    const e: FieldErrors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Enter a valid email";
    if (!form.message.trim()) e.message = "Tell us about your project";
    else if (form.message.trim().length < 20)
      e.message = "Please add a bit more detail (20+ characters)";
    if (!form.service) e.service = "Select a service";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function onSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    if (form.website) return;
    setServerMessage("");
    if (!validate()) return;
    setStatus("submitting");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.company.trim(),
          service: form.service,
          message: form.message.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setStatus("error");
        setServerMessage(data.error || "Something went wrong. Please try again.");
        return;
      }
      setStatus("success");
      setForm(initial);
      setErrors({});
    } catch {
      setStatus("error");
      setServerMessage("Network error. Check your connection and retry.");
    }
  }

  const fieldClass = "input-sleek mt-1.5 w-full";

  return (
    <div className="glass rounded-2xl p-7 sm:p-8">
      <AnimatePresence mode="wait">
        {status === "success" ? (
          <motion.div
            key="ok"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center py-12 text-center"
            role="status"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/10">
              <svg className="h-6 w-6 text-emerald-400" viewBox="0 0 24 24" fill="none">
                <path d="M5 13l4 4L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <h3 className="mt-5 text-xl font-semibold text-white">
              Request received
            </h3>
            <p className="mt-2 max-w-sm text-[14px] text-slate-400">
              Thank you — we&apos;ll review your message and respond shortly
              at the email you provided.
            </p>
            <button
              type="button"
              onClick={() => setStatus("idle")}
              className="mt-8 rounded-lg border border-white/[0.08] px-5 py-2.5 text-[13px] font-medium text-slate-300 transition-colors hover:border-white/[0.15] hover:text-white"
            >
              Send another message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={onSubmit}
            className="relative space-y-4"
            noValidate
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Name" required error={errors.name}>
                <input
                  id="name"
                  name="name"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className={fieldClass}
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-err" : undefined}
                  placeholder="Your full name"
                />
              </Field>
              <Field id="email" label="Email" required error={errors.email}>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className={fieldClass}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-err" : undefined}
                  placeholder="you@company.com"
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="phone" label="Phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  className={fieldClass}
                  placeholder="+94 77 000 0000"
                />
              </Field>
              <Field id="company" label="Company">
                <input
                  id="company"
                  name="company"
                  autoComplete="organization"
                  value={form.company}
                  onChange={(e) => setForm((f) => ({ ...f, company: e.target.value }))}
                  className={fieldClass}
                  placeholder="Company name"
                />
              </Field>
            </div>

            <Field id="service" label="Service interest" required error={errors.service}>
              <select
                id="service"
                name="service"
                value={form.service}
                onChange={(e) => setForm((f) => ({ ...f, service: e.target.value }))}
                className={`${fieldClass} appearance-none`}
                aria-invalid={!!errors.service}
                aria-describedby={errors.service ? "service-err" : undefined}
              >
                <option value="">Choose a service</option>
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
              </select>
            </Field>

            <Field id="message" label="Project details" required error={errors.message}>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className={`${fieldClass} resize-y`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-err" : undefined}
                placeholder="Briefly describe your project, goals, and timeline..."
              />
            </Field>

            <input
              type="text"
              name="company_website_hp"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden={true}
              className="pointer-events-none absolute left-0 top-0 h-px w-px opacity-0"
              value={form.website}
              onChange={(e) => setForm((f) => ({ ...f, website: e.target.value }))}
            />

            {status === "error" && serverMessage && (
              <p className="text-[13px] text-red-400" role="alert">
                {serverMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="w-full rounded-lg bg-white py-3 text-[14px] font-semibold text-[var(--bg-primary)] transition-all hover:bg-slate-100 hover:shadow-lg hover:shadow-white/10 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:px-10"
            >
              {status === "submitting" ? "Sending..." : "Send request"}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-[13px] font-medium text-slate-400">
        {label}
        {required && <span className="ml-0.5 text-cyan-500/70">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-[12px] text-red-400/90">
          {error}
        </p>
      )}
    </div>
  );
}
