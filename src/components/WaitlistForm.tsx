"use client";

import { useState, type FormEvent } from "react";
import { waitlist } from "@/content/site";
import { Cta } from "./Primitives";
import { CheckIcon } from "./Icons";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-2xl bg-ink-950 px-4 py-3.5 text-[0.97rem] text-cream-50 placeholder:text-cream-600 transition-colors duration-300 hairline focus:bg-ink-950";

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const payload = {
      email: String(data.get("email") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      business: String(data.get("business") ?? "").trim(),
      // Honeypot: a real person never fills this in.
      website: String(data.get("website") ?? ""),
    };

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) {
      setStatus("error");
      setMessage(waitlist.errors.email);
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        return;
      }

      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setStatus("error");
      setMessage(
        res.status === 429
          ? waitlist.errors.rate
          : res.status === 409
            ? waitlist.errors.duplicate
            : body?.error === "invalid_email"
              ? waitlist.errors.email
              : waitlist.errors.generic,
      );
    } catch {
      setStatus("error");
      setMessage(waitlist.errors.generic);
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-[19rem] flex-col items-start justify-center"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-400 text-ink-950">
          <CheckIcon className="h-5 w-5" />
        </span>
        <h3 className="mt-6 text-[1.9rem] leading-tight text-cream-50">
          {waitlist.successHeading}
        </h3>
        <p className="mt-3 max-w-sm text-[0.97rem] leading-relaxed text-cream-400">
          {waitlist.successBody}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3.5">
      <div>
        <label
          htmlFor="wl-email"
          className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600"
        >
          {waitlist.fields.email}
        </label>
        <input
          id="wl-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          placeholder={waitlist.fields.emailPlaceholder}
          aria-invalid={status === "error" || undefined}
          aria-describedby="wl-status"
          className={fieldClass}
        />
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="wl-company"
            className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600"
          >
            {waitlist.fields.company}
          </label>
          <input
            id="wl-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={waitlist.fields.companyPlaceholder}
            className={fieldClass}
          />
        </div>

        <div>
          <label
            htmlFor="wl-business"
            className="mb-2 block font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600"
          >
            {waitlist.fields.business}
          </label>
          <select
            id="wl-business"
            name="business"
            defaultValue=""
            className={`${fieldClass} appearance-none bg-[length:0.7rem] bg-[right_1.1rem_center] bg-no-repeat pr-10`}
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8' fill='none'%3E%3Cpath d='M1 1.5 6 6.5l5-5' stroke='%238a8279' stroke-width='1.3' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E\")",
            }}
          >
            <option value="">{waitlist.fields.businessPlaceholder}</option>
            {waitlist.businessOptions.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Honeypot — hidden from people and from assistive tech. */}
      <div aria-hidden="true" className="absolute h-px w-px overflow-hidden opacity-0">
        <label htmlFor="wl-website">Lämna detta fält tomt</label>
        <input id="wl-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="pt-2">
        <Cta type="submit" disabled={status === "submitting"} className="w-full justify-between">
          {status === "submitting" ? waitlist.submitting : waitlist.submit}
        </Cta>
      </div>

      <p
        id="wl-status"
        aria-live="polite"
        className={`min-h-[1.25rem] text-[0.85rem] ${
          status === "error" ? "text-amber-300" : "text-cream-600"
        }`}
      >
        {status === "error" ? message : waitlist.reassurance}
      </p>
    </form>
  );
}
