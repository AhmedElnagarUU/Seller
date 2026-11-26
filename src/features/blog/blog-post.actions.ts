"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionResult } from "@/shared/types/action";
import { failureFrom, validationFailure } from "@/shared/lib/action-result";
import { readText } from "@/shared/lib/form-data";
import { requireAdmin } from "@/features/auth/session";
import { postInputSchema } from "@/features/blog/blog-post.schemas";
import {
  createPost,
  deletePost,
  publishPost,
  unpublishPost,
  updatePost,
} from "@/features/blog/blog-post.service";

function readPostForm(formData: FormData): Record<string, string> {
  return {
    title: readText(formData, "title"),
    slug: readText(formData, "slug"),
    excerpt: readText(formData, "excerpt"),
    body: readText(formData, "body"),
  };
}

function revalidateBlogPages(): void {
  revalidatePath("/blog");
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/admin/blog");
  revalidatePath("/admin/blog/[id]", "page");
  revalidatePath("/sitemap.xml");
}

export async function createPostAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  const values = readPostForm(formData);
  const parsed = postInputSchema.safeParse(values);
  if (!parsed.success) return validationFailure(parsed.error, values);
  let id: string;
  try {
    ({ id } = await createPost(parsed.data));
  } catch (error) {
    return failureFrom(error, "createPostAction", values);
  }
  revalidateBlogPages();
  redirect(`/admin/blog/${id}`);
}

export async function updatePostAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  const values = readPostForm(formData);
  const parsed = postInputSchema.safeParse(values);
  if (!parsed.success) return validationFailure(parsed.error, values);
  try {
    await updatePost(readText(formData, "id"), parsed.data);
  } catch (error) {
    return failureFrom(error, "updatePostAction", values);
  }
  revalidateBlogPages();
  return { ok: true, data: undefined, message: "Saved." };
}

export async function publishPostAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  try {
    await publishPost(readText(formData, "id"));
  } catch (error) {
    return failureFrom(error, "publishPostAction", {});
  }
  revalidateBlogPages();
  return { ok: true, data: undefined, message: "Post published." };
}

export async function unpublishPostAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  try {
    await unpublishPost(readText(formData, "id"));
  } catch (error) {
    return failureFrom(error, "unpublishPostAction", {});
  }
  revalidateBlogPages();
  return { ok: true, data: undefined, message: "Post unpublished." };
}

export async function deletePostAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  await requireAdmin();
  try {
    await deletePost(readText(formData, "id"));
  } catch (error) {
    return failureFrom(error, "deletePostAction", {});
  }
  revalidateBlogPages();
  redirect("/admin/blog");
}
