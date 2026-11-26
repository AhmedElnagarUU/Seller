import type { Metadata } from "next";
import { Stack } from "@/shared/layout/Stack";
import { Heading } from "@/shared/ui/Heading";
import { requireAdmin } from "@/features/auth/session";
import { BlogPostForm } from "@/features/blog/components/admin/BlogPostForm";

export const metadata: Metadata = {
  title: "New post · Theme Store",
  robots: { index: false },
};

export default async function NewBlogPostPage() {
  await requireAdmin();

  return (
    <Stack>
      <Heading level={1}>New post</Heading>
      <BlogPostForm />
    </Stack>
  );
}
