"use client";

import { useActionState, useState } from "react";
import { Inline } from "@/shared/layout/Inline";
import { Stack } from "@/shared/layout/Stack";
import { Button } from "@/shared/ui/Button";
import { FormError } from "@/shared/ui/FormError";
import { SubmitButton } from "@/shared/ui/SubmitButton";
import { Text } from "@/shared/ui/Text";
import { deletePostAction } from "@/features/blog/blog-post.actions";

type DeleteBlogPostProps = {
  postId: string;
};

// Two steps: "Delete post" asks for a confirmation, then "Yes, delete post" deletes for good (D-157).
export function DeleteBlogPost({ postId }: DeleteBlogPostProps) {
  const [state, formAction] = useActionState(deletePostAction, null);
  const [isConfirming, setIsConfirming] = useState(false);
  const formError = state?.ok === false ? state.error : null;

  if (!isConfirming) {
    return (
      <Stack align="start">
        <Button variant="danger" onClick={() => setIsConfirming(true)}>
          Delete post
        </Button>
      </Stack>
    );
  }

  return (
    <form action={formAction}>
      <Stack>
        <FormError message={formError} />
        <Text>This deletes the post and its cover image for good.</Text>
        <input type="hidden" name="id" value={postId} />
        <Inline gap="sm" wrap>
          <SubmitButton variant="danger" pendingText="Deleting…">
            Yes, delete post
          </SubmitButton>
          <Button variant="secondary" onClick={() => setIsConfirming(false)}>
            Cancel
          </Button>
        </Inline>
      </Stack>
    </form>
  );
}
