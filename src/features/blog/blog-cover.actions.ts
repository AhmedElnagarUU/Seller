"use server";

import { revalidatePath } from "next/cache";
import type { ActionResult } from "@/shared/types/action";
import { failureFrom, validationFailure } from "@/shared/lib/action-result";
import type { PresignedUpload } from "@/shared/storage/s3";
import { requireAdmin } from "@/features/auth/session";
import {
  createCoverUploadUrl,
  removeCoverImage,
  setCoverImage,
  updateCoverAlt,
} from "@/features/blog/blog-cover.service";
import {
  createCoverUploadUrlSchema,
  removeCoverImageSchema,
  setCoverImageSchema,
  updateCoverAltSchema,
} from "@/features/blog/blog-post.schemas";

// These actions are called from client code (not from a <form>), so they take one unknown argument.

function revalidateCoverPages(): void {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/admin/blog");
  revalidatePath("/admin/blog/[id]", "page");
  revalidatePath("/sitemap.xml");
}

export async function createCoverUploadUrlAction(input: unknown): Promise<ActionResult<PresignedUpload>> {
  await requireAdmin();
  const parsed = createCoverUploadUrlSchema.safeParse(input);
  if (!parsed.success) return validationFailure(parsed.error, {});
  let upload: PresignedUpload;
  try {
    upload = await createCoverUploadUrl(parsed.data);
  } catch (error) {
    return failureFrom(error, "createCoverUploadUrlAction", {});
  }
  return { ok: true, data: upload };
}

export async function setCoverImageAction(input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = setCoverImageSchema.safeParse(input);
  if (!parsed.success) return validationFailure(parsed.error, {});
  try {
    await setCoverImage(parsed.data);
  } catch (error) {
    return failureFrom(error, "setCoverImageAction", {});
  }
  revalidateCoverPages();
  return { ok: true, data: undefined };
}

export async function removeCoverImageAction(input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = removeCoverImageSchema.safeParse(input);
  if (!parsed.success) return validationFailure(parsed.error, {});
  try {
    await removeCoverImage(parsed.data);
  } catch (error) {
    return failureFrom(error, "removeCoverImageAction", {});
  }
  revalidateCoverPages();
  return { ok: true, data: undefined };
}

export async function updateCoverAltAction(input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const parsed = updateCoverAltSchema.safeParse(input);
  if (!parsed.success) return validationFailure(parsed.error, {});
  try {
    await updateCoverAlt(parsed.data);
  } catch (error) {
    return failureFrom(error, "updateCoverAltAction", {});
  }
  revalidateCoverPages();
  return { ok: true, data: undefined };
}
