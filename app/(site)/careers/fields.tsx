"use client";

import { startTransition } from "react";
import { ArrowRight, CircleAlert, CircleCheck, Loader2 } from "lucide-react";

import type { ApplicationState } from "./actions";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Select } from "@/components/ui/select";

/* Shared pieces of the two /careers forms, so the job and internship
   applications look and behave identically. */

export const fieldBase = cn(
  "w-full rounded-xl border border-input bg-background px-4 py-3 text-[0.9375rem]",
  "text-foreground placeholder:text-muted-foreground/70",
  "transition-colors duration-[var(--duration-fast)]",
  "focus:border-primary focus:outline-none",
);

function RequiredMark() {
  return (
    <span aria-hidden className="text-primary">
      {" "}*
    </span>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  return error ? (
    <p id={id} className="text-sm text-destructive">
      {error}
    </p>
  ) : null;
}

/**
 * The form shell. Submits through onSubmit rather than `action=` on purpose:
 * a form action resets every field when it settles, which would wipe a long
 * application just because one field failed validation. On success the form
 * gives way to a confirmation — resubmitting the same details is never wanted.
 */
export function ApplicationForm({
  state,
  action,
  pending,
  submitLabel,
  children,
}: {
  state: ApplicationState;
  action: (data: FormData) => void;
  pending: boolean;
  submitLabel: string;
  children: React.ReactNode;
}) {
  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="flex flex-col items-start gap-4">
        <span className="grid size-12 place-items-center rounded-full border border-hairline bg-wash">
          <CircleCheck className="size-6 text-primary" aria-hidden />
        </span>
        <h3 className="text-xl font-medium tracking-tight">Application received</h3>
        <p className="text-[0.9375rem] leading-[1.7] text-muted-foreground">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        startTransition(() => action(data));
      }}
      className="flex flex-col gap-5"
      noValidate
    >
      {children}

      {/* Honeypot — visually and programmatically hidden from real users. */}
      <div aria-hidden className="hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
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
              {submitLabel}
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

export function Field({
  id,
  name,
  label,
  error,
  required,
  type = "text",
  ...rest
}: {
  id: string;
  name: string;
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
      <FieldError id={`${fieldId}-error`} error={error} />
    </div>
  );
}

export function SelectField({
  id,
  name,
  label,
  error,
  options,
}: {
  id: string;
  name: string;
  label: string;
  error?: string;
  options: readonly string[];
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
        options={options.map((o) => ({ value: o, label: o }))}
        className={cn(fieldBase, error && "border-destructive")}
      />
      <FieldError id={`${fieldId}-error`} error={error} />
    </div>
  );
}

export function TextAreaField({
  id,
  name,
  label,
  placeholder,
  error,
}: {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  error?: string;
}) {
  const fieldId = `${id}-${name}`;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={fieldId} className="text-sm font-medium text-foreground">
        {label}
        <RequiredMark />
      </label>
      <textarea
        id={fieldId}
        name={name}
        rows={5}
        required
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${fieldId}-error` : undefined}
        placeholder={placeholder}
        className={cn(fieldBase, "resize-y", error && "border-destructive")}
      />
      <FieldError id={`${fieldId}-error`} error={error} />
    </div>
  );
}
