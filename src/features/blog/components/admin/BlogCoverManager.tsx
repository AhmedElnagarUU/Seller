"use client";

import { useRef, useState, useTransition } from "react";
import type { ActionResult } from "@/shared/types/action";
import { readText } from "@/shared/lib/form-data";
import { Inline } from "@/shared/layout/Inline";
import { Stack } from "@/shared/layout/Stack";
import { Button } from "@/shared/ui/Button";
import { FileField } from "@/shared/ui/FileField";
import { FormError } from "@/shared/ui/FormError";
import { Heading } from "@/shared/ui/Heading";
import { ImageFrame } from "@/shared/ui/ImageFrame";
import { ProgressBar } from "@/shared/ui/ProgressBar";
import { Text } from "@/shared/ui/Text";
import { TextField } from "@/shared/ui/TextField";
import { removeCoverImageAction, updateCoverAltAction } from "@/features/blog/blog-cover.actions";
import { useBlogCoverUpload } from "@/features/blog/components/admin/useBlogCoverUpload";
import type { BlogCoverImageDTO } from "@/features/blog/blog-post.types";

const PREVIEW_SIZES = "160px";

type BlogCoverManagerProps = {
  postId: string;
  coverImage: BlogCoverImageDTO | null;
};

export function BlogCoverManager({ postId, coverImage }: BlogCoverManagerProps) {
  const upload = useBlogCoverUpload(postId);
  const uploadFormRef = useRef<HTMLFormElement>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isSaving, startTransition] = useTransition();
  const isBusy = isSaving || upload.isUploading;

  function readNewAlt(): string {
    return uploadFormRef.current ? readText(new FormData(uploadFormRef.current), "newAlt") : "";
  }

  function run(action: () => Promise<ActionResult>): void {
    setActionError(null);
    startTransition(async () => {
      const result = await action();
      setActionError(result.ok ? null : result.error);
    });
  }

  return (
    <Stack>
      <Heading level={2}>Cover image</Heading>
      <Text tone="muted">One image, JPG, PNG or WebP, up to 3 MB, 300 to 6000 pixels.</Text>
      <FormError message={upload.error ?? actionError} />
      {coverImage ? (
        <Stack>
          <div className="w-40">
            <ImageFrame src={coverImage.url} alt={coverImage.alt} sizes={PREVIEW_SIZES} />
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              run(() => updateCoverAltAction({ postId, alt: readText(new FormData(event.currentTarget), "alt") }));
            }}
          >
            <Inline align="end" wrap>
              <TextField label="Alt text for the cover" name="alt" defaultValue={coverImage.alt} />
              <Button type="submit" size="sm" variant="secondary" disabled={isBusy}>
                Save alt text
              </Button>
            </Inline>
          </form>
          <Inline gap="sm">
            <Button
              size="sm"
              variant="danger"
              disabled={isBusy}
              onClick={() => run(() => removeCoverImageAction({ postId }))}
            >
              Remove cover
            </Button>
          </Inline>
        </Stack>
      ) : (
        <Text>No cover image yet.</Text>
      )}
      <form ref={uploadFormRef}>
        <Stack>
          <TextField label="Alt text for the new image" name="newAlt" />
          <FileField
            key={upload.finishedUploads}
            label={coverImage ? "Replace the cover image" : "Add a cover image"}
            name="cover"
            accept="image/jpeg,image/png,image/webp"
            disabled={isBusy}
            onChange={(file) => {
              if (file) upload.startUpload(file, readNewAlt());
            }}
          />
        </Stack>
      </form>
      {upload.isUploading ? (
        <Stack gap="xs">
          <ProgressBar percent={upload.percent} label="Uploading image" />
          <Text>Uploading… {upload.percent}%</Text>
        </Stack>
      ) : null}
    </Stack>
  );
}
