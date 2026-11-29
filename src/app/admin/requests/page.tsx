import type { Metadata } from "next";
import { Stack } from "@/shared/layout/Stack";
import { Heading } from "@/shared/ui/Heading";
import { Pagination } from "@/shared/ui/Pagination";
import { Text } from "@/shared/ui/Text";
import { requireAdmin } from "@/features/auth/session";
import { ProjectRequestTable } from "@/features/projects/components/admin/ProjectRequestTable";
import { PROJECT_MESSAGES } from "@/features/projects/project-request.constants";
import { projectRequestSearchParamsSchema } from "@/features/projects/project-request.schemas";
import { listProjectRequests } from "@/features/projects/project-request.service";

export const metadata: Metadata = {
  title: "Project requests · Bochke",
  robots: { index: false },
};

type AdminRequestsPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function buildHref(page: number): string {
  return page > 1 ? `/admin/requests?page=${page}` : "/admin/requests";
}

export default async function AdminRequestsPage({ searchParams }: AdminRequestsPageProps) {
  await requireAdmin();
  const { page } = projectRequestSearchParamsSchema.parse(await searchParams);
  const result = await listProjectRequests({ page });

  return (
    <Stack>
      <Heading level={1}>Project requests</Heading>
      {result.items.length > 0 ? (
        <ProjectRequestTable items={result.items} />
      ) : (
        <Text>{PROJECT_MESSAGES.adminEmpty}</Text>
      )}
      <Pagination page={result.page} totalPages={result.totalPages} buildHref={buildHref} />
    </Stack>
  );
}
