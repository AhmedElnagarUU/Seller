import { formatDate } from "@/shared/lib/dates";
import { Badge } from "@/shared/ui/Badge";
import { Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow } from "@/shared/ui/Table";
import { TextLink } from "@/shared/ui/TextLink";
import { BLOG_STATUS_LABELS } from "@/features/blog/blog-post.constants";
import type { BlogPostAdminListItemDTO } from "@/features/blog/blog-post.types";

type BlogPostTableProps = {
  posts: BlogPostAdminListItemDTO[];
};

export function BlogPostTable({ posts }: BlogPostTableProps) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableHeaderCell>Title</TableHeaderCell>
          <TableHeaderCell>Status</TableHeaderCell>
          <TableHeaderCell>Published</TableHeaderCell>
          <TableHeaderCell>Updated</TableHeaderCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {posts.map((post) => (
          <TableRow key={post.id}>
            <TableCell>
              <TextLink href={`/admin/blog/${post.id}`}>{post.title}</TextLink>
            </TableCell>
            <TableCell>
              <Badge tone={post.status === "published" ? "success" : "neutral"}>
                {BLOG_STATUS_LABELS[post.status]}
              </Badge>
            </TableCell>
            <TableCell>{post.publishedAt ? formatDate(post.publishedAt) : "—"}</TableCell>
            <TableCell>{formatDate(post.updatedAt)}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
