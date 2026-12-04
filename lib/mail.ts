import "server-only";

import { site } from "@/lib/content";

/**
 * Shared delivery config and sanitisers for the site's form actions (contact
 * enquiries and internship applications). Lives outside the `"use server"`
 * action files because those may only export async functions.
 *
 *   RESEND_API_KEY     — Resend secret key (server-only credential).
 *   CONTACT_TO_EMAIL   — inbox that receives submissions (defaults to site.email).
 *   CONTACT_FROM_EMAIL — verified sender on our domain, e.g.
 *                        "DevSyndicate <contact@devsyndicate.in>".
 *
 * None of these are `NEXT_PUBLIC_*`, so they never reach the browser bundle.
 * The recipient is fixed by config, never by form input — a form can't be used
 * to relay mail to an arbitrary address.
 */
export const RESEND_API_KEY = process.env.RESEND_API_KEY;
export const TO_EMAIL = process.env.CONTACT_TO_EMAIL ?? site.email;
export const FROM_EMAIL =
  process.env.CONTACT_FROM_EMAIL ?? `DevSyndicate <${site.email}>`;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Neutralise a value before it goes into an email header (subject / reply-to).
 *  Strips CR/LF so a crafted field can't inject extra headers, and caps length. */
export function headerSafe(value: string, max = 200): string {
  return value.replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

/** Minimal HTML escape so submitted text can't inject markup into the email body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
