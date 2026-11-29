"use client";

import { useActionState } from "react";
import { Stack } from "@/shared/layout/Stack";
import { formKey, submittedValue } from "@/shared/lib/action-result";
import { Alert } from "@/shared/ui/Alert";
import { FormError } from "@/shared/ui/FormError";
import { HoneypotField } from "@/shared/ui/HoneypotField";
import { SelectField } from "@/shared/ui/SelectField";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { TextAreaField } from "@/shared/ui/TextAreaField";
import { TextField } from "@/shared/ui/TextField";
import { sendProjectRequestAction } from "@/features/projects/project-request.actions";
import {
  PROJECT_BUDGETS,
  PROJECT_BUDGET_LABELS,
  PROJECT_HONEYPOT_FIELD,
  PROJECT_TIMELINES,
  PROJECT_TIMELINE_LABELS,
  PROJECT_TYPES,
  PROJECT_TYPE_LABELS,
} from "@/features/projects/project-request.constants";

const TYPE_OPTIONS = PROJECT_TYPES.map((value) => ({ value, label: PROJECT_TYPE_LABELS[value] }));
const BUDGET_OPTIONS = PROJECT_BUDGETS.map((value) => ({ value, label: PROJECT_BUDGET_LABELS[value] }));
const TIMELINE_OPTIONS = PROJECT_TIMELINES.map((value) => ({ value, label: PROJECT_TIMELINE_LABELS[value] }));

export function ProjectRequestForm() {
  const [state, formAction] = useActionState(sendProjectRequestAction, null);
  const fieldErrors = state?.ok === false ? state.fieldErrors : undefined;
  const formError = state?.ok === false && !state.fieldErrors ? state.error : null;

  if (state?.ok) return <Alert tone="success">{state.message}</Alert>;

  return (
    <form key={formKey(state)} action={formAction}>
      <Stack>
        <FormError message={formError} />
        <TextField
          label="Your name"
          name="name"
          autoComplete="name"
          defaultValue={submittedValue(state, "name", "")}
          required
          errors={fieldErrors?.name}
        />
        <TextField
          label="Email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={submittedValue(state, "email", "")}
          required
          errors={fieldErrors?.email}
        />
        <TextField
          label="Company (optional)"
          name="company"
          autoComplete="organization"
          defaultValue={submittedValue(state, "company", "")}
          errors={fieldErrors?.company}
        />
        <SelectField
          label="What do you need?"
          name="projectType"
          options={TYPE_OPTIONS}
          placeholder="Choose one"
          defaultValue={submittedValue(state, "projectType", "")}
          required
          errors={fieldErrors?.projectType}
        />
        <SelectField
          label="Budget"
          name="budget"
          options={BUDGET_OPTIONS}
          placeholder="Choose one"
          defaultValue={submittedValue(state, "budget", "")}
          required
          errors={fieldErrors?.budget}
        />
        <SelectField
          label="Timeline"
          name="timeline"
          options={TIMELINE_OPTIONS}
          placeholder="Choose one"
          defaultValue={submittedValue(state, "timeline", "")}
          required
          errors={fieldErrors?.timeline}
        />
        <TextField
          label="Current website (optional)"
          name="websiteUrl"
          type="url"
          placeholder="https://"
          defaultValue={submittedValue(state, "websiteUrl", "")}
          errors={fieldErrors?.websiteUrl}
        />
        <TextAreaField
          label="Tell us about your project"
          name="message"
          rows={6}
          hint="Goals, pages you need, examples you like — at least 20 characters."
          defaultValue={submittedValue(state, "message", "")}
          required
          errors={fieldErrors?.message}
        />
        <HoneypotField name={PROJECT_HONEYPOT_FIELD} />
        <SubmitButton pendingText="Sending…">Send request</SubmitButton>
      </Stack>
    </form>
  );
}
