import Link from "next/link";
import { Stack } from "@/shared/layout/Stack";
import { formatDate } from "@/shared/lib/dates";
import { Card } from "@/shared/ui/Card";
import { Heading } from "@/shared/ui/Heading";
import { ImageFrame } from "@/shared/ui/ImageFrame";
import { Text } from "@/shared/ui/Text";
import type { BlogPostCardDTO } from "@/features/blog/blog-post.types";

const CARD_IMAGE_SIZES = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

type BlogPostCardProps = {
  post: BlogPostCardDTO;
};

export function BlogPostCard({ post }: BlogPostCardProps) {
  return (
    <Card>
      <Stack gap="sm">
        {post.coverImage ? (
          <ImageFrame src={post.coverImage.url} alt={post.coverImage.alt} sizes={CARD_IMAGE_SIZES} />
        ) : (
          <div aria-hidden="true">
            <Card padding="lg">
              <Text tone="muted" weight="bold">
                {post.title}
              </Text>
            </Card>
          </div>
        )}
        <Heading level={3}>
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </Heading>
        <Text size="sm" tone="muted">
          {formatDate(post.publishedAt)}
        </Text>
        <Text>{post.excerpt}</Text>
      </Stack>
    </Card>
  );
}
