"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import type { ActionResult } from "@/shared/types/action";
import { failureFrom, validationFailure } from "@/shared/lib/action-result";
import { readText } from "@/shared/lib/form-data";
import { requireAdmin } from "@/features/auth/session";
import { readClientIp } from "@/features/auth/client-ip";
import {
  PROJECT_HONEYPOT_FIELD,
  PROJECT_SENT_MESSAGE_PREFIX,
  PROJECT_SENT_MESSAGE_SUFFIX,
} from "@/features/projects/project-request.constants";
import { projectRequestInputSchema, projectRequestStatusSchema } from "@/features/projects/project-request.schemas";
import { createProjectRequest, updateProjectRequestStatus } from "@/features/projects/project-request.service";

// Public: a visitor needs no login (D-164), so there is no auth check here.
export async function sendProjectRequestAction(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const values = {
    name: readText(formData, "name"),
    email: readText(formData, "email"),
    company: readText(formData, "company"),
    projectType: readText(formData, "projectType"),
    budget: readText(formData, "budget"),
    timeline: readText(formData, "timeline"),
    websiteUrl: readText(formData, "websiteUrl"),
    message: readText(formData, "message"),
  };
  const parsed = projectRequestInputSchema.safeParse(values);
  if (!parsed.success) return validationFailure(parsed.error, values);
  try {
    const ip = readClientIp(await headers());
    await createProjectRequest(parsed.data, { ip, honeypot: readText(formData, PROJECT_HONEYPOT_FIELD) });
  } catch (error) {
    return failureFrom(error, "sendProjectRequestAction", values);
  }
  revalidatePath("/admin/requests");
  revalidatePath("/admin", "layout");
  return {
    ok: true,
    data: undefined,
    message: `${PROJECT_SENT_MESSAGE_PREFIX}${parsed.data.email}${PROJECT_SENT_MESSAGE_SUFFIX}`,
  };
}

export async function updateProjectRequestStatusAction(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  await requireAdmin();
  const parsed = projectRequestStatusSchema.safeParse({
    id: readText(formData, "id"),
    status: readText(formData, "status"),
  });
  if (!parsed.success) return validationFailure(parsed.error, {});
  try {
    await updateProjectRequestStatus(parsed.data.id, parsed.data.status);
  } catch (error) {
    return failureFrom(error, "updateProjectRequestStatusAction", {});
  }
  revalidatePath("/admin/requests");
  revalidatePath("/admin/requests/[id]", "page");
  revalidatePath("/admin", "layout");
  return { ok: true, data: undefined, message: "Saved." };
}
