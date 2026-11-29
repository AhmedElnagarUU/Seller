"use client";

import { useActionState } from "react";
import { Stack } from "@/shared/layout/Stack";
import { Alert } from "@/shared/ui/Alert";
import { FormError } from "@/shared/ui/FormError";
import { SelectField } from "@/shared/ui/SelectField";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { updateProjectRequestStatusAction } from "@/features/projects/project-request.actions";
import {
  PROJECT_REQUEST_STATUSES,
  PROJECT_STATUS_LABELS,
  type ProjectRequestStatus,
} from "@/features/projects/project-request.constants";

const STATUS_OPTIONS = PROJECT_REQUEST_STATUSES.map((value) => ({ value, label: PROJECT_STATUS_LABELS[value] }));

type ProjectRequestStatusFormProps = {
  requestId: string;
  status: ProjectRequestStatus;
};

export function ProjectRequestStatusForm({ requestId, status }: ProjectRequestStatusFormProps) {
  const [state, formAction] = useActionState(updateProjectRequestStatusAction, null);
  const fieldErrors = state?.ok === false ? state.fieldErrors : undefined;
  const formError = state?.ok === false && !state.fieldErrors ? state.error : null;

  return (
    <form action={formAction}>
      <Stack>
        {state?.ok ? <Alert tone="success">{state.message}</Alert> : null}
        <FormError message={formError} />
        <input type="hidden" name="id" value={requestId} />
        <SelectField label="Status" name="status" options={STATUS_OPTIONS} defaultValue={status} errors={fieldErrors?.status} />
        <SubmitButton pendingText="Saving…">Save</SubmitButton>
      </Stack>
    </form>
  );
}
