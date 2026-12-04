"use client";

import { useActionState, useId } from "react";

import { submitInternship, type InternshipState } from "./actions";
import { ApplicationForm, Field, SelectField, TextAreaField } from "./fields";
import { careers } from "@/lib/content";

const initialState: InternshipState = { status: "idle" };

export function InternshipForm() {
  const [state, action, pending] = useActionState(submitInternship, initialState);
  const id = useId();
  const e = state.fieldErrors ?? {};

  return (
    <ApplicationForm
      state={state}
      action={action}
      pending={pending}
      submitLabel="Submit internship application"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id} name="name" label="Full name" required autoComplete="name" placeholder="Priya Sharma" error={e.name} />
        <Field id={id} name="email" type="email" label="Email" required autoComplete="email" placeholder="priya@example.com" error={e.email} />
        <Field id={id} name="phone" type="tel" label="Phone" required autoComplete="tel" placeholder="+91 98765 43210" error={e.phone} />
        <Field id={id} name="college" label="College / university" required placeholder="Your institution" error={e.college} />
        <Field id={id} name="course" label="Degree & branch" required placeholder="B.E. Computer Science" error={e.course} />
        <SelectField id={id} name="year" label="Year of study" error={e.year} options={careers.internship.yearsOfStudy} />
        <SelectField id={id} name="track" label="Internship track" error={e.track} options={careers.internship.tracks.map((t) => t.name)} />
        <Field id={id} name="portfolio" type="url" label="GitHub / LinkedIn / portfolio" placeholder="https://github.com/you" error={e.portfolio} />
      </div>

      <Field
        id={id}
        name="resume"
        type="url"
        label="Resume link"
        placeholder="Google Drive or Dropbox link — set to “anyone with the link”"
        error={e.resume}
      />

      <TextAreaField
        id={id}
        name="message"
        label="Why do you want to intern with us?"
        placeholder="What you’ve built or learned so far, what you want to get better at, and when you’re available."
        error={e.message}
      />
    </ApplicationForm>
  );
}
