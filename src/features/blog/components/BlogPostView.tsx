import { Stack } from "@/shared/layout/Stack";
import { formatDate } from "@/shared/lib/dates";
import { Heading } from "@/shared/ui/Heading";
import { ImageFrame } from "@/shared/ui/ImageFrame";
import { MarkdownText } from "@/shared/ui/MarkdownText";
import { Text } from "@/shared/ui/Text";
import { TextLink } from "@/shared/ui/TextLink";
import type { BlogPostDTO } from "@/features/blog/blog-post.types";

const COVER_SIZES = "(min-width: 768px) 768px, 100vw";

type BlogPostViewProps = {
  post: BlogPostDTO;
};

export function BlogPostView({ post }: BlogPostViewProps) {
  return (
    <Stack gap="lg">
      {post.coverImage ? <ImageFrame src={post.coverImage.url} alt={post.coverImage.alt} sizes={COVER_SIZES} priority /> : null}
      <Heading level={1}>{post.title}</Heading>
      <Text size="sm" tone="muted">
        {formatDate(post.publishedAt)}
      </Text>
      <MarkdownText>{post.body}</MarkdownText>
      <TextLink href="/blog">← All posts</TextLink>
    </Stack>
  );
}
