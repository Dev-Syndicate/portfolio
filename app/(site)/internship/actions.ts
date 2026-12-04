"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

import { internship, site } from "@/lib/content";
import {
  EMAIL_RE,
  FROM_EMAIL,
  RESEND_API_KEY,
  TO_EMAIL,
  escapeHtml,
  headerSafe,
} from "@/lib/mail";

export type InternshipField =
  | "name"
  | "email"
  | "phone"
  | "college"
  | "course"
  | "year"
  | "track"
  | "portfolio"
  | "resume"
  | "message";

export type InternshipState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<InternshipField, string>>;
};

/* Digits with optional +, spaces, dashes and brackets; 10–15 digits in all. */
const PHONE_RE = /^\+?[\d\s\-()]{10,20}$/;

const TRACKS: readonly string[] = internship.tracks.map((t) => t.name);
const YEARS: readonly string[] = internship.yearsOfStudy;

/** Accept only http(s) URLs, so a link in the email can't be `javascript:`. */
function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

/**
 * Handles an internship application.
 *
 * Same delivery path as the contact form: Resend to our own inbox, applicant's
 * address as Reply-To only. Track and year are checked against the published
 * lists so the select can't be bypassed with arbitrary values. Without an API
 * key the submission is refused rather than faking success.
 */
export async function submitInternship(
  _prev: InternshipState,
  formData: FormData,
): Promise<InternshipState> {
  const get = (key: string) => String(formData.get(key) ?? "").trim();

  const name = get("name");
  const email = get("email");
  const phone = get("phone");
  const college = get("college");
  const course = get("course");
  const year = get("year");
  const track = get("track");
  const portfolio = get("portfolio");
  const resume = get("resume");
  const message = get("message");
  // Honeypot: bots fill every field, humans never see this one.
  const website = get("website");

  const fieldErrors: InternshipState["fieldErrors"] = {};
  if (name.length < 2) fieldErrors.name = "Please tell us your full name.";
  if (!EMAIL_RE.test(email))
    fieldErrors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 10)
    fieldErrors.phone = "Please enter a valid phone number.";
  if (college.length < 2)
    fieldErrors.college = "Please enter your college or university.";
  if (course.length < 2)
    fieldErrors.course = "Please enter your degree and branch.";
  if (!YEARS.includes(year)) fieldErrors.year = "Please choose your year of study.";
  if (!TRACKS.includes(track)) fieldErrors.track = "Please choose a track.";
  if (portfolio && !isHttpUrl(portfolio))
    fieldErrors.portfolio = "Please enter a full link, starting with https://";
  if (resume && !isHttpUrl(resume))
    fieldErrors.resume = "Please enter a full link, starting with https://";
  if (message.length < 20)
    fieldErrors.message =
      "A few sentences on why you want to intern with us helps us review fairly.";

  if (Object.keys(fieldErrors).length > 0) {
    return {
      status: "error",
      message: "Please correct the highlighted fields.",
      fieldErrors,
    };
  }

  // Silently accept-and-drop spam so bots get no signal.
  if (website) {
    return { status: "success", message: "Thanks — your application is in." };
  }

  if (!RESEND_API_KEY) {
    console.error("[internship] RESEND_API_KEY is not set; cannot deliver application.");
    return {
      status: "error",
      message: `Our form isn't connected yet — please email your details to ${site.email} and we'll pick it up from there.`,
    };
  }

  try {
    const referer = (await headers()).get("referer") ?? undefined;
    const resend = new Resend(RESEND_API_KEY);

    const subject = headerSafe(`Internship application — ${name} (${track})`);

    const link = (url: string) =>
      url ? `<a href="${escapeHtml(url)}">${escapeHtml(url)}</a>` : "—";

    const rows: [string, string][] = [
      ["Name", escapeHtml(name)],
      ["Email", escapeHtml(email)],
      ["Phone", escapeHtml(phone)],
      ["College", escapeHtml(college)],
      ["Degree / branch", escapeHtml(course)],
      ["Year of study", escapeHtml(year)],
      ["Track", escapeHtml(track)],
      ["Portfolio / GitHub / LinkedIn", link(portfolio)],
      ["Resume", link(resume)],
      ["Why DevSyndicate", escapeHtml(message).replace(/\n/g, "<br>")],
      ["Submitted from", escapeHtml(referer ?? "—")],
    ];

    const html = `
      <h2>New internship application</h2>
      <table cellpadding="6" style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td valign="top"><strong>${label}</strong></td><td>${value}</td></tr>`,
          )
          .join("\n")}
      </table>
    `.trim();

    const { error } = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject,
      html,
    });

    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    console.error("[internship] delivery failed:", error);
    return {
      status: "error",
      message: `Something went wrong sending your application. Please email your details to ${site.email} instead.`,
    };
  }

  return {
    status: "success",
    message:
      "Thanks — your application is in. We review every one and will get back to you by email.",
  };
}
