import { ArrowLeft, ArrowRight } from "lucide-react";
import { Measure } from "@/shared/layout/Measure";
import { Section } from "@/shared/layout/Section";
import { Stack } from "@/shared/layout/Stack";
import { formatDate } from "@/shared/lib/dates";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { CtaBand } from "@/shared/ui/CtaBand";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Heading } from "@/shared/ui/Heading";
import { ImageFrame } from "@/shared/ui/ImageFrame";
import { MarkdownText } from "@/shared/ui/MarkdownText";
import { TextLink } from "@/shared/ui/TextLink";
import type { BlogPostDTO } from "@/features/blog/blog-post.types";

const COVER_SIZES = "(min-width: 1400px) 1280px, 100vw";

type BlogPostViewProps = {
  post: BlogPostDTO;
};

export function BlogPostView({ post }: BlogPostViewProps) {
  return (
    <>
      <Section noBorder>
        <Stack gap="xl">
          <Measure>
            <Stack gap="lg">
              <TextLink href="/blog">← All posts</TextLink>
              <Eyebrow>{formatDate(post.publishedAt)}</Eyebrow>
              <Heading level={1} size="title">
                {post.title}
              </Heading>
            </Stack>
          </Measure>
          {post.coverImage ? (
            <ImageFrame
              src={post.coverImage.url}
              alt={post.coverImage.alt}
              sizes={COVER_SIZES}
              priority
              aspect="43/24"
            />
          ) : null}
          <Measure>
            <MarkdownText>{post.body}</MarkdownText>
          </Measure>
        </Stack>
      </Section>
      <Section tone="raised">
        <CtaBand
          title={
            <>
              Ready for your <em>next theme?</em>
            </>
          }
          text="Pay once, download the .zip and get every future version for free."
        >
          <ButtonLink href="/themes" size="lg" trailingIcon={ArrowRight}>
            Browse themes
          </ButtonLink>
          <ButtonLink href="/blog" size="lg" variant="secondary" icon={ArrowLeft}>
            More posts
          </ButtonLink>
        </CtaBand>
      </Section>
    </>
  );
}
