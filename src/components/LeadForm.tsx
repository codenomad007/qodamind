"use client";

import { useState } from "react";
import { FORMSUBMIT_AJAX_URLS, FORMSUBMIT_FORM_ACTION } from "@/lib/site-contact";

const fieldClass =
  "w-full rounded-lg border border-neutral-200 bg-white px-3 py-2.5 text-sm text-neutral-900 outline-none ring-zentise-red/25 transition focus:ring-2 dark:border-neutral-600 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder:text-neutral-500";

async function postOnce(
  url: string,
  payload: Record<string, string | boolean>,
): Promise<boolean> {
  const jsonRes = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (jsonRes.ok) return true;

  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(payload)) {
    params.append(k, typeof v === "boolean" ? (v ? "true" : "false") : String(v));
  }
  const formRes = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
    body: params.toString(),
  });
  return formRes.ok;
}

/** Notify every address in FORMSUBMIT_AJAX_URLS (each inbox must activate FormSubmit once). */
async function postToFormSubmit(payload: Record<string, string | boolean>): Promise<boolean> {
  const results = await Promise.all(FORMSUBMIT_AJAX_URLS.map((url) => postOnce(url, payload)));
  return results.every(Boolean);
}

export type LeadFormVariant = "compact" | "full";

type Props = {
  variant?: LeadFormVariant;
  idPrefix?: string;
  onSuccess?: () => void;
  className?: string;
  /** No outer card chrome (e.g. inside modal) */
  embedded?: boolean;
};

export function LeadForm({
  variant = "full",
  idPrefix = "lead",
  onSuccess,
  className = "",
  embedded = false,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const company = String(fd.get("company") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const interest = String(fd.get("interest") ?? "").trim();
    const message = String(fd.get("message") ?? "").trim();

    const payload: Record<string, string | boolean> = {
      name,
      email,
      company,
      phone,
      interest,
      message,
      form_source: idPrefix,
      _subject: `qodamind website — ${idPrefix.replace(/-/g, " ")}`,
      _replyto: email,
      _captcha: false,
      _template: "table",
    };

    setStatus("sending");
    try {
      const ok = await postToFormSubmit(payload);
      if (!ok) {
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  }

  const compact = variant === "compact";

  if (status === "sent") {
    return (
      <div
        className={`rounded-xl border border-zentise-red/20 bg-neutral-50 p-6 text-center shadow-sm dark:border-zentise-red/30 dark:bg-neutral-950 ${className}`}
      >
        <p className="text-lg font-semibold text-zentise-red">Thank you</p>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-300">
          We will reach out shortly with next steps.
        </p>
      </div>
    );
  }

  const shell =
    embedded
      ? "p-0"
      : `rounded-xl border border-neutral-200/80 bg-white/95 p-5 shadow-lg shadow-neutral-900/5 backdrop-blur dark:border-neutral-700 dark:bg-neutral-900/95 dark:shadow-black/20 ${compact ? "max-w-md" : ""}`;

  return (
    <form
      action={FORMSUBMIT_FORM_ACTION}
      method="POST"
      onSubmit={handleSubmit}
      className={`${shell} ${className}`}
      noValidate
    >
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"}>
        <div className={compact ? "sm:col-span-2" : ""}>
          <label htmlFor={`${idPrefix}-name`} className="sr-only">
            Full name
          </label>
          <input
            id={`${idPrefix}-name`}
            name="name"
            required
            placeholder="Full name"
            autoComplete="name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-email`} className="sr-only">
            Work email
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            placeholder="Work email"
            autoComplete="email"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-company`} className="sr-only">
            Company
          </label>
          <input
            id={`${idPrefix}-company`}
            name="company"
            placeholder="Company"
            autoComplete="organization"
            className={fieldClass}
          />
        </div>
        {!compact && (
          <div>
            <label htmlFor={`${idPrefix}-phone`} className="sr-only">
              Phone
            </label>
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              placeholder="Phone (optional)"
              autoComplete="tel"
              className={fieldClass}
            />
          </div>
        )}
        {compact && (
          <div className="sm:col-span-2">
            <label htmlFor={`${idPrefix}-phone`} className="sr-only">
              Phone
            </label>
            <input
              id={`${idPrefix}-phone`}
              name="phone"
              type="tel"
              placeholder="Phone (optional)"
              autoComplete="tel"
              className={fieldClass}
            />
          </div>
        )}
        <div className={compact ? "sm:col-span-2" : "sm:col-span-2"}>
          <label htmlFor={`${idPrefix}-interest`} className="sr-only">
            Interest
          </label>
          <select
            id={`${idPrefix}-interest`}
            name="interest"
            defaultValue=""
            required
            className={fieldClass}
          >
            <option value="" disabled>
              What do you need?
            </option>
            <option value="Web & full-stack applications">Web & full-stack applications</option>
            <option value="Android & iOS apps">Android & iOS apps</option>
            <option value="AI solutions">AI solutions</option>
            <option value="Package inquiry (Starter / Pro / Ultra / AI upgrade)">
              Package inquiry (Starter / Pro / Ultra / AI upgrade)
            </option>
            <option value="Something else">Something else</option>
          </select>
        </div>
        {!compact && (
          <div className="sm:col-span-2">
            <label htmlFor={`${idPrefix}-message`} className="sr-only">
              Requirements & message
            </label>
            <textarea
              id={`${idPrefix}-message`}
              name="message"
              rows={3}
              placeholder="Describe your requirements, success metrics, and timeline"
              className={`${fieldClass} resize-none`}
            />
          </div>
        )}
      </div>
      {status === "error" && (
        <p className="mt-3 text-sm text-zentise-red">
          Something went wrong. Please email us directly or try again.
        </p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-4 w-full rounded-lg bg-zentise-red py-3 text-sm font-semibold text-white transition hover:bg-qodamind-indigo disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : compact ? "Request a call" : "Send message"}
      </button>
      <p className="mt-2 text-center text-xs text-neutral-500 dark:text-neutral-400">
        By submitting, you agree to be contacted about qodamind services.
      </p>
    </form>
  );
}
