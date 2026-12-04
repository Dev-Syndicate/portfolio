"use server";

import { headers } from "next/headers";
import { Resend } from "resend";

import { careers, site } from "@/lib/content";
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

export type JobField =
  | "name"
  | "email"
  | "phone"
  | "role"
  | "experience"
  | "location"
  | "company"
  | "notice"
  | "portfolio"
  | "resume"
  | "message";

export type ApplicationState<F extends string = string> = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<F, string>>;
};

export type InternshipState = ApplicationState<InternshipField>;
export type JobState = ApplicationState<JobField>;

/* Digits with optional +, spaces, dashes and brackets. */
const PHONE_RE = /^\+?[\d\s\-()]{10,20}$/;

const TRACKS: readonly string[] = careers.internship.tracks.map((t) => t.name);
const YEARS: readonly string[] = careers.internship.yearsOfStudy;
const ROLES: readonly string[] = careers.job.roles.map((r) => r.name);
const EXPERIENCE: readonly string[] = careers.job.experience;
const NOTICE: readonly string[] = careers.job.noticePeriods;

/** Accept only http(s) URLs, so a link in the email can't be `javascript:`. */
function isHttpUrl(value: string): boolean {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function validPhone(phone: string): boolean {
  return PHONE_RE.test(phone) && phone.replace(/\D/g, "").length >= 10;
}

const LINK_ERROR = "Please enter a full link, starting with https://";

type Row = [label: string, value: string, kind?: "link" | "multiline"];

/**
 * Sends one application to our inbox via Resend. Applicant's address is only
 * ever a Reply-To; From stays on our verified domain. Without an API key the
 * submission is refused rather than faking success.
 */
async function deliver<F extends string>(
  tag: string,
  heading: string,
  subject: string,
  replyTo: string,
  rows: Row[],
  successMessage: string,
): Promise<ApplicationState<F>> {
  if (!RESEND_API_KEY) {
    console.error(`[${tag}] RESEND_API_KEY is not set; cannot deliver application.`);
    return {
      status: "error",
      message: `Our form isn't connected yet — please email your details to ${site.email} and we'll pick it up from there.`,
    };
  }

  try {
    const referer = (await headers()).get("referer") ?? "—";

    const cell = ([, value, kind]: Row) => {
      if (!value) return "—";
      const safe = escapeHtml(value);
      if (kind === "link") return `<a href="${safe}">${safe}</a>`;
      if (kind === "multiline") return safe.replace(/\n/g, "<br>");
      return safe;
    };

    const html = `
      <h2>${escapeHtml(heading)}</h2>
      <table cellpadding="6" style="border-collapse:collapse;font-family:system-ui,sans-serif;font-size:14px">
        ${[...rows, ["Submitted from", referer] as Row]
          .map(
            (row) =>
              `<tr><td valign="top"><strong>${escapeHtml(row[0])}</strong></td><td>${cell(row)}</td></tr>`,
          )
          .join("\n")}
      </table>
    `.trim();

    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo,
      subject: headerSafe(subject),
      html,
    });

    if (error) throw new Error(`${error.name}: ${error.message}`);
  } catch (error) {
    console.error(`[${tag}] delivery failed:`, error);
    return {
      status: "error",
      message: `Something went wrong sending your application. Please email your details to ${site.email} instead.`,
    };
  }

  return { status: "success", message: successMessage };
}

const reader = (formData: FormData) => (key: string) =>
  String(formData.get(key) ?? "").trim();

const invalid = <F extends string>(
  fieldErrors: Partial<Record<F, string>>,
): ApplicationState<F> => ({
  status: "error",
  message: "Please correct the highlighted fields.",
  fieldErrors,
});

/** Internship application — students. */
export async function submitInternship(
  _prev: InternshipState,
  formData: FormData,
): Promise<InternshipState> {
  const get = reader(formData);
  const v = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    college: get("college"),
    course: get("course"),
    year: get("year"),
    track: get("track"),
    portfolio: get("portfolio"),
    resume: get("resume"),
    message: get("message"),
  };

  const e: InternshipState["fieldErrors"] = {};
  if (v.name.length < 2) e.name = "Please tell us your full name.";
  if (!EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";
  if (!validPhone(v.phone)) e.phone = "Please enter a valid phone number.";
  if (v.college.length < 2) e.college = "Please enter your college or university.";
  if (v.course.length < 2) e.course = "Please enter your degree and branch.";
  if (!YEARS.includes(v.year)) e.year = "Please choose your year of study.";
  if (!TRACKS.includes(v.track)) e.track = "Please choose a track.";
  if (v.portfolio && !isHttpUrl(v.portfolio)) e.portfolio = LINK_ERROR;
  if (v.resume && !isHttpUrl(v.resume)) e.resume = LINK_ERROR;
  if (v.message.length < 20)
    e.message = "A few sentences on why you want to intern with us helps us review fairly.";

  if (Object.keys(e).length > 0) return invalid(e);

  // Honeypot: silently accept-and-drop spam so bots get no signal.
  if (get("website")) return { status: "success", message: "Thanks — your application is in." };

  return deliver<InternshipField>(
    "internship",
    "New internship application",
    `Internship application — ${v.name} (${v.track})`,
    v.email,
    [
      ["Name", v.name],
      ["Email", v.email],
      ["Phone", v.phone],
      ["College", v.college],
      ["Degree / branch", v.course],
      ["Year of study", v.year],
      ["Track", v.track],
      ["Portfolio / GitHub / LinkedIn", v.portfolio, "link"],
      ["Resume", v.resume, "link"],
      ["Why DevSyndicate", v.message, "multiline"],
    ],
    "Thanks — your internship application is in. We review every one and will get back to you by email.",
  );
}

/** Job application — experienced hires. */
export async function submitJob(
  _prev: JobState,
  formData: FormData,
): Promise<JobState> {
  const get = reader(formData);
  const v = {
    name: get("name"),
    email: get("email"),
    phone: get("phone"),
    role: get("role"),
    experience: get("experience"),
    location: get("location"),
    company: get("company"),
    notice: get("notice"),
    portfolio: get("portfolio"),
    resume: get("resume"),
    message: get("message"),
  };

  const e: JobState["fieldErrors"] = {};
  if (v.name.length < 2) e.name = "Please tell us your full name.";
  if (!EMAIL_RE.test(v.email)) e.email = "Please enter a valid email address.";
  if (!validPhone(v.phone)) e.phone = "Please enter a valid phone number.";
  if (!ROLES.includes(v.role)) e.role = "Please choose the role you’re applying for.";
  if (!EXPERIENCE.includes(v.experience)) e.experience = "Please choose your experience.";
  if (v.location.length < 2) e.location = "Please enter your current city.";
  if (!NOTICE.includes(v.notice)) e.notice = "Please choose your notice period.";
  if (v.portfolio && !isHttpUrl(v.portfolio)) e.portfolio = LINK_ERROR;
  if (!isHttpUrl(v.resume)) e.resume = "Please add a link to your resume, starting with https://";
  if (v.message.length < 20)
    e.message = "A few sentences about your experience helps us review fairly.";

  if (Object.keys(e).length > 0) return invalid(e);

  if (get("website")) return { status: "success", message: "Thanks — your application is in." };

  return deliver<JobField>(
    "job",
    "New job application",
    `Job application — ${v.name} (${v.role})`,
    v.email,
    [
      ["Name", v.name],
      ["Email", v.email],
      ["Phone", v.phone],
      ["Role", v.role],
      ["Experience", v.experience],
      ["Current city", v.location],
      ["Current company", v.company],
      ["Notice period", v.notice],
      ["Portfolio / GitHub / LinkedIn", v.portfolio, "link"],
      ["Resume", v.resume, "link"],
      ["About", v.message, "multiline"],
    ],
    "Thanks — your job application is in. We review every one and will get back to you by email.",
  );
}
