import { spamRules } from "./rules";

export type QuoteFields = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  message: string;
  /** Honeypot value; real visitors leave it empty. */
  website: string;
  /** Milliseconds the form was open before submit (measured in the browser). */
  elapsedMs: unknown;
};

export type SpamVerdict =
  | { drop: false; note?: "timing_missing" }
  | { drop: true; reason: string };

type Rules = {
  companyContains: readonly string[];
  emailDomainPatterns: readonly RegExp[];
  messagePatterns: readonly RegExp[];
  minFillMs: number;
};

export function emailDomain(email: string) {
  const at = email.lastIndexOf("@");
  return at === -1 ? "" : email.slice(at + 1).trim().toLowerCase();
}

export function checkSpam(fields: QuoteFields, rules: Rules = spamRules): SpamVerdict {
  if (fields.website.trim()) {
    return { drop: true, reason: "honeypot" };
  }

  const company = fields.company.toLowerCase();
  if (rules.companyContains.some((needle) => company.includes(needle.toLowerCase()))) {
    return { drop: true, reason: "company" };
  }

  const domain = emailDomain(fields.email);
  if (rules.emailDomainPatterns.some((pattern) => pattern.test(domain))) {
    return { drop: true, reason: "email_domain" };
  }

  if (rules.messagePatterns.some((pattern) => pattern.test(fields.message))) {
    return { drop: true, reason: "message" };
  }

  const elapsed = Number(fields.elapsedMs);
  const hasTiming =
    fields.elapsedMs !== undefined &&
    fields.elapsedMs !== null &&
    fields.elapsedMs !== "" &&
    Number.isFinite(elapsed) &&
    elapsed >= 0;
  if (!hasTiming) {
    return { drop: false, note: "timing_missing" };
  }
  if (elapsed < rules.minFillMs) {
    return { drop: true, reason: "too_fast" };
  }
  return { drop: false };
}

/** One structured log line for Vercel runtime logs. No phone, no full message. */
export function logLine(event: "quote_dropped" | "quote_timing_missing", fields: QuoteFields, reason: string) {
  return JSON.stringify({
    event,
    reason,
    at: new Date().toISOString(),
    emailDomain: emailDomain(fields.email),
    company: fields.company.slice(0, 120),
    service: fields.service.slice(0, 60),
    message80: fields.message.replace(/\s+/g, " ").slice(0, 80),
    elapsedMs: typeof fields.elapsedMs === "number" ? fields.elapsedMs : null,
  });
}
