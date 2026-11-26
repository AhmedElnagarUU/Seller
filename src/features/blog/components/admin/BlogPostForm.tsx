"use client";

import { useActionState, useState } from "react";
import { Stack } from "@/shared/layout/Stack";
import { formKey, submittedValue } from "@/shared/lib/action-result";
import { Alert } from "@/shared/ui/Alert";
import { FormError } from "@/shared/ui/FormError";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { TextAreaField } from "@/shared/ui/TextAreaField";
import { TextField } from "@/shared/ui/TextField";
import { createPostAction, updatePostAction } from "@/features/blog/blog-post.actions";
import type { BlogPostAdminDTO } from "@/features/blog/blog-post.types";

const BODY_ROWS = 18;

type BlogPostFormProps = {
  post?: BlogPostAdminDTO;
};

// "My First Post" becomes "my-first-post".
function toSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function BlogPostForm({ post }: BlogPostFormProps) {
  const [state, formAction] = useActionState(post ? updatePostAction : createPostAction, null);
  // An existing post keeps its slug. A new one follows the title until the admin edits the slug.
  const [isSlugEdited, setIsSlugEdited] = useState(post !== undefined);
  const fieldErrors = state?.ok === false ? state.fieldErrors : undefined;
  const formError = state?.ok === false && !state.fieldErrors ? state.error : null;

  function handleInput(event: React.FormEvent<HTMLFormElement>) {
    const field = event.target;
    if (!(field instanceof HTMLInputElement)) return;
    if (field.name === "slug") setIsSlugEdited(true);
    if (field.name !== "title" || isSlugEdited) return;
    const slugField = event.currentTarget.elements.namedItem("slug");
    if (slugField instanceof HTMLInputElement) slugField.value = toSlug(field.value);
  }

  return (
    <form key={formKey(state)} action={formAction} onInput={handleInput}>
      <Stack>
        {state?.ok ? <Alert tone="success">{state.message}</Alert> : null}
        <FormError message={formError} />
        {post ? <input type="hidden" name="id" value={post.id} /> : null}
        <TextField
          label="Title"
          name="title"
          defaultValue={submittedValue(state, "title", post?.title ?? "")}
          required
          errors={fieldErrors?.title}
        />
        <TextField
          label="Slug"
          name="slug"
          defaultValue={submittedValue(state, "slug", post?.slug ?? "")}
          required
          errors={fieldErrors?.slug}
        />
        <TextAreaField
          label="Excerpt"
          name="excerpt"
          defaultValue={submittedValue(state, "excerpt", post?.excerpt ?? "")}
          required
          rows={3}
          errors={fieldErrors?.excerpt}
        />
        <TextAreaField
          label="Body"
          name="body"
          defaultValue={submittedValue(state, "body", post?.body ?? "")}
          required
          rows={BODY_ROWS}
          hint="Markdown."
          errors={fieldErrors?.body}
        />
        <SubmitButton pendingText="Saving…">{post ? "Save changes" : "Create post"}</SubmitButton>
      </Stack>
    </form>
  );
}
