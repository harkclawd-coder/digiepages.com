"use client";

import { useEffect, useRef, useState } from "react";
import { Check, WarningCircle } from "@phosphor-icons/react";
import { SITE } from "@/lib/site";

const inputCls =
  "h-12 w-full rounded-xl border border-line bg-paper px-4 text-[15px] text-ink outline-none transition-colors duration-300 focus:border-accent-text aria-[invalid=true]:border-[#e05d4f]";

const INTERESTS = ["audit", "listings", "growth", "leads", "multi-location"] as const;

// TODO: set NEXT_PUBLIC_CONTACT_WEBHOOK_URL at build time to a public n8n
// webhook (https, no token, no secret). Until that exists, the form tells
// people to call or email instead of pretending the message was sent.
function contactWebhook(): string | null {
  const raw = process.env.NEXT_PUBLIC_CONTACT_WEBHOOK_URL?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

function ReachUs() {
  return (
    <>
      Call{" "}
      <a href={`tel:${SITE.phoneTel}`} className="font-medium text-ink underline underline-offset-4">
        {SITE.phone}
      </a>{" "}
      or email{" "}
      <a href={`mailto:${SITE.email}`} className="font-medium text-ink underline underline-offset-4">
        {SITE.email}
      </a>
      .
    </>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "unavailable" | "error">("idle");
  const interestRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const plan = new URLSearchParams(window.location.search).get("plan");
    if (plan && (INTERESTS as readonly string[]).includes(plan) && interestRef.current) {
      interestRef.current.value = plan;
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const business = String(data.get("business") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const interest = String(data.get("interest") ?? "audit");
    const honeypot = String(data.get("dp_hp") ?? "").trim();

    const next: Record<string, string> = {};
    if (!name) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email address.";
    if (!business) next.business = "Enter your business name.";
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus("idle");
      return;
    }

    if (honeypot) {
      setStatus("unavailable");
      return;
    }

    const endpoint = contactWebhook();
    if (!endpoint) {
      setStatus("unavailable");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, business, interest, message }),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative grid gap-6" aria-busy={status === "sending"}>
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden="true">
        <label htmlFor="dp_hp">Company website</label>
        <input id="dp_hp" name="dp_hp" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="grid gap-2">
          <label htmlFor="name" className="text-sm font-medium">Your name</label>
          <input id="name" name="name" autoComplete="name" className={inputCls}
            aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} />
          {errors.name && (
            <p id="name-err" className="flex items-center gap-1.5 text-sm text-[#e05d4f]">
              <WarningCircle size={15} weight="fill" /> {errors.name}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <label htmlFor="email" className="text-sm font-medium">Work email</label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputCls}
            aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} />
          {errors.email && (
            <p id="email-err" className="flex items-center gap-1.5 text-sm text-[#e05d4f]">
              <WarningCircle size={15} weight="fill" /> {errors.email}
            </p>
          )}
        </div>
      </div>
      <div className="grid gap-2">
        <label htmlFor="business" className="text-sm font-medium">Business name</label>
        <input id="business" name="business" autoComplete="organization" className={inputCls}
          aria-invalid={!!errors.business} aria-describedby={errors.business ? "business-err" : undefined} />
        {errors.business && (
          <p id="business-err" className="flex items-center gap-1.5 text-sm text-[#e05d4f]">
            <WarningCircle size={15} weight="fill" /> {errors.business}
          </p>
        )}
      </div>
      <div className="grid gap-2">
        <label htmlFor="interest" className="text-sm font-medium">What do you need help with?</label>
        <select id="interest" name="interest" defaultValue="audit" ref={interestRef} className={inputCls}>
          <option value="audit">A free local visibility audit</option>
          <option value="listings">Local Listings</option>
          <option value="growth">Local Growth</option>
          <option value="leads">Local Leads</option>
          <option value="multi-location">Multi-Location</option>
        </select>
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="text-sm font-medium">
          Anything we should know? <span className="text-muted">(optional)</span>
        </label>
        <textarea id="message" name="message" rows={4}
          className={`${inputCls} h-auto py-3`} />
      </div>
      {status === "unavailable" && (
        <p role="status" className="text-sm leading-relaxed text-ink">
          This form is not connected yet. <ReachUs />
        </p>
      )}
      {status === "error" && (
        <p role="status" className="text-sm leading-relaxed text-ink">
          We could not send that from here. <ReachUs />
        </p>
      )}
      {status === "sent" && (
        <p role="status" className="text-sm leading-relaxed text-ink">
          Request received. We will reply within one business day.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-5">
        <button
          type="submit"
          disabled={status === "sending"}
          className="group inline-flex h-12 items-center gap-3 whitespace-nowrap rounded-full bg-accent pl-6 pr-2 text-[15px] font-medium text-on-accent shadow-[0_10px_30px_-12px_var(--accent)] transition-[transform,background-color] duration-300 ease-glide hover:bg-accent-strong active:scale-[0.97] disabled:opacity-70"
        >
          {status === "sending" ? "Sending" : "Send request"}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-on-accent/15 transition-transform duration-300 ease-glide group-hover:translate-x-0.5 group-hover:-translate-y-px">
            <Check size={16} weight="bold" />
          </span>
        </button>
      </div>
    </form>
  );
}
