import { Grid } from "@/shared/layout/Grid";
import { BlogPostCard } from "@/features/blog/components/BlogPostCard";
import type { BlogPostCardDTO } from "@/features/blog/blog-post.types";

type BlogPostListProps = {
  posts: BlogPostCardDTO[];
};

export function BlogPostList({ posts }: BlogPostListProps) {
  return (
    <Grid columns={3} gap="lg">
      {posts.map((post) => (
        <BlogPostCard key={post.id} post={post} />
      ))}
    </Grid>
  );
}
