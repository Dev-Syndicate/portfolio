"use client";

import { useActionState, useId } from "react";

import { submitJob, type JobState } from "./actions";
import { ApplicationForm, Field, SelectField, TextAreaField } from "./fields";
import { careers } from "@/lib/content";

const initialState: JobState = { status: "idle" };

export function JobForm() {
  const [state, action, pending] = useActionState(submitJob, initialState);
  const id = useId();
  const e = state.fieldErrors ?? {};

  return (
    <ApplicationForm
      state={state}
      action={action}
      pending={pending}
      submitLabel="Submit job application"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id} name="name" label="Full name" required autoComplete="name" placeholder="Rahul Verma" error={e.name} />
        <Field id={id} name="email" type="email" label="Email" required autoComplete="email" placeholder="rahul@example.com" error={e.email} />
        <Field id={id} name="phone" type="tel" label="Phone" required autoComplete="tel" placeholder="+91 98765 43210" error={e.phone} />
        <SelectField id={id} name="role" label="Role applying for" error={e.role} options={careers.job.roles.map((r) => r.name)} />
        <SelectField id={id} name="experience" label="Experience" error={e.experience} options={careers.job.experience} />
        <Field id={id} name="location" label="Current city" required autoComplete="address-level2" placeholder="Chennai" error={e.location} />
        <Field id={id} name="company" label="Current company" autoComplete="organization" placeholder="Optional" />
        <SelectField id={id} name="notice" label="Notice period" error={e.notice} options={careers.job.noticePeriods} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id} name="resume" type="url" label="Resume link" required placeholder="Google Drive / Dropbox link" error={e.resume} />
        <Field id={id} name="portfolio" type="url" label="GitHub / LinkedIn / portfolio" placeholder="https://linkedin.com/in/you" error={e.portfolio} />
      </div>

      <TextAreaField
        id={id}
        name="message"
        label="Tell us about your experience"
        placeholder="What you’ve built, the stack you’re strongest in, and why this role."
        error={e.message}
      />
    </ApplicationForm>
  );
}
