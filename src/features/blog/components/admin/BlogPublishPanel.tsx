"use client";

import { useActionState } from "react";
import { Stack } from "@/shared/layout/Stack";
import type { ActionResult } from "@/shared/types/action";
import { Alert } from "@/shared/ui/Alert";
import { Badge } from "@/shared/ui/Badge";
import { FormError } from "@/shared/ui/FormError";
import { Heading } from "@/shared/ui/Heading";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { publishPostAction, unpublishPostAction } from "@/features/blog/blog-post.actions";
import { BLOG_STATUS_LABELS, type BlogPostStatus } from "@/features/blog/blog-post.constants";

type BlogPublishPanelProps = {
  postId: string;
  status: BlogPostStatus;
};

function errorOf(state: ActionResult | null): string | null {
  return state?.ok === false ? state.error : null;
}

function SuccessMessage({ state }: { state: ActionResult | null }) {
  return state?.ok ? <Alert tone="success">{state.message}</Alert> : null;
}

// The status changes after a successful action, so the panel owns both action states and shows the success of the
// action that led to the current form.
export function BlogPublishPanel({ postId, status }: BlogPublishPanelProps) {
  const [publishState, publishAction] = useActionState(publishPostAction, null);
  const [unpublishState, unpublishAction] = useActionState(unpublishPostAction, null);
  const isPublished = status === "published";

  return (
    <Stack>
      <Heading level={2}>Status</Heading>
      <Badge tone={isPublished ? "success" : "neutral"}>{BLOG_STATUS_LABELS[status]}</Badge>
      <form action={isPublished ? unpublishAction : publishAction}>
        <Stack>
          <FormError message={errorOf(isPublished ? unpublishState : publishState)} />
          <SuccessMessage state={isPublished ? publishState : unpublishState} />
          <input type="hidden" name="id" value={postId} />
          {isPublished ? (
            <SubmitButton variant="danger" pendingText="Unpublishing…">
              Unpublish
            </SubmitButton>
          ) : (
            <SubmitButton pendingText="Publishing…">Publish</SubmitButton>
          )}
        </Stack>
      </form>
    </Stack>
  );
}
