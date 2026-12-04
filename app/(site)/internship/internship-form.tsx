"use client";

import { startTransition, useActionState, useId } from "react";
import { ArrowRight, CircleAlert, CircleCheck, Loader2 } from "lucide-react";

import {
  submitInternship,
  type InternshipField,
  type InternshipState,
} from "./actions";
import { internship } from "@/lib/content";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

const initialState: InternshipState = { status: "idle" };

const fieldBase = cn(
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-[0.9375rem]",
  "text-foreground placeholder:text-muted-foreground/70",
  "transition-colors duration-[var(--duration-fast)]",
  "focus:border-primary focus:outline-none",
);

export function InternshipForm() {
  const [state, formAction, pending] = useActionState(
    submitInternship,
    initialState,
  );
  const id = useId();
  const errors = state.fieldErrors ?? {};

  /* Once the application is in, the form gives way to the confirmation — a
     second submit of the same details is never what the student wants. */
  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-start gap-4">
        <span className="grid size-12 place-items-center rounded-full border border-hairline bg-wash">
          <CircleCheck className="size-6 text-primary" aria-hidden />
        </span>
        <h2 className="text-xl font-medium tracking-tight">Application received</h2>
        <p className="text-[0.9375rem] leading-[1.7] text-muted-foreground">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form
      /* Submitted through onSubmit rather than `action=` on purpose: a form
         action resets every field when it settles, which would wipe a long
         application just because one field failed validation. */
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => formAction(data));
      }}
      className="flex flex-col gap-5"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id={id} name="name" label="Full name" required autoComplete="name" placeholder="Priya Sharma" error={errors.name} />
        <Field id={id} name="email" type="email" label="Email" required autoComplete="email" placeholder="priya@example.com" error={errors.email} />
        <Field id={id} name="phone" type="tel" label="Phone" required autoComplete="tel" placeholder="+91 98765 43210" error={errors.phone} />
        <Field id={id} name="college" label="College / university" required autoComplete="organization" placeholder="Your institution" error={errors.college} />
        <Field id={id} name="course" label="Degree & branch" required placeholder="B.E. Computer Science" error={errors.course} />

        <SelectField
          id={id}
          name="year"
          label="Year of study"
          error={errors.year}
          options={internship.yearsOfStudy.map((y) => ({ value: y, label: y }))}
        />

        <SelectField
          id={id}
          name="track"
          label="Internship track"
          error={errors.track}
          options={internship.tracks.map((t) => ({ value: t.name, label: t.name }))}
        />

        <Field id={id} name="portfolio" type="url" label="GitHub / LinkedIn / portfolio" placeholder="https://github.com/you" error={errors.portfolio} />
      </div>

      <Field
        id={id}
        name="resume"
        type="url"
        label="Resume link"
        placeholder="Google Drive or Dropbox link — set to “anyone with the link”"
        error={errors.resume}
      />

      <div className="flex flex-col gap-2">
        <label htmlFor={`${id}-message`} className="text-sm font-medium text-foreground">
          Why do you want to intern with us?{" "}
          <span aria-hidden className="text-primary">*</span>
        </label>
        <textarea
          id={`${id}-message`}
          name="message"
          rows={5}
          required
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${id}-message-error` : undefined}
          placeholder="What you’ve built or learned so far, what you want to get better at, and when you’re available."
          className={cn(fieldBase, "resize-y", errors.message && "border-destructive")}
        />
        {errors.message ? (
          <p id={`${id}-message-error`} className="text-sm text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>

      {/* Honeypot — visually and programmatically hidden from real users. */}
      <div aria-hidden className="hidden">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={pending} className={buttonVariants({ size: "lg" })}>
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden />
              Submitting
            </>
          ) : (
            <>
              Submit application
              <ArrowRight className="size-4" aria-hidden />
            </>
          )}
        </button>
        <p className="text-sm text-muted-foreground">
          Fields marked <span className="text-primary">*</span> are required.
        </p>
      </div>

      <div aria-live="polite" role="status">
        {state.status === "error" && state.message ? (
          <p className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-foreground">
            <CircleAlert className="mt-0.5 size-4 shrink-0 text-destructive" aria-hidden />
            {state.message}
          </p>
        ) : null}
      </div>
    </form>
  );
}

function RequiredMark() {
  return (
    <span aria-hidden className="text-primary">
      {" "}*
    </span>
  );
}

function SelectField({
  id,
  name,
  label,
  error,
  options,
}: {
  id: string;
  name: InternshipField;
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}) {
  const fieldId = `${id}-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label id={`${fieldId}-label`} htmlFor={fieldId} className="text-sm font-medium text-foreground">
        {label}
        <RequiredMark />
      </label>
      <Select
        id={fieldId}
        name={name}
        labelledBy={`${fieldId}-label`}
        describedBy={error ? `${fieldId}-error` : undefined}
        invalid={Boolean(error)}
        placeholder="Select…"
        options={options}
        className={cn(fieldBase, error && "border-destructive")}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function Field({
  id,
  name,
  label,
  error,
  required,
  type = "text",
  ...rest
}: {
  id: string;
  name: InternshipField;
  label: string;
  error?: string;
  required?: boolean;
  type?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "id" | "name">) {
  const fieldId = `${id}-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={fieldId} className="text-sm font-medium text-foreground">
        {label}
        {required ? <RequiredMark /> : null}
      </label>
      <input
        id={fieldId}
        name={name}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        className={cn(fieldBase, error && "border-destructive")}
        {...rest}
      />
      {error ? (
        <p id={`${fieldId}-error`} className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}
