import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { formatDateTime } from "@/shared/lib/dates";
import { Inline } from "@/shared/layout/Inline";
import { Stack } from "@/shared/layout/Stack";
import { ButtonAnchor } from "@/shared/ui/ButtonAnchor";
import { Card } from "@/shared/ui/Card";
import { Heading } from "@/shared/ui/Heading";
import { Text } from "@/shared/ui/Text";
import { requireAdmin } from "@/features/auth/session";
import { ProjectRequestStatusBadge } from "@/features/projects/components/admin/ProjectRequestStatusBadge";
import { ProjectRequestStatusForm } from "@/features/projects/components/admin/ProjectRequestStatusForm";
import {
  PROJECT_BUDGET_LABELS,
  PROJECT_TIMELINE_LABELS,
  PROJECT_TYPE_LABELS,
} from "@/features/projects/project-request.constants";
import { getProjectRequest } from "@/features/projects/project-request.service";

export const metadata: Metadata = {
  title: "Project request · Bochke",
  robots: { index: false },
};

const REPLY_SUBJECT = "Your Bochke project request";
const NOT_GIVEN = "—";

type AdminRequestDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminRequestDetailPage({ params }: AdminRequestDetailPageProps) {
  await requireAdmin();
  const { id } = await params;
  const request = await getProjectRequest(id);
  if (!request) notFound();

  return (
    <Stack gap="lg">
      <Inline>
        <Heading level={1}>{request.name}</Heading>
        <ProjectRequestStatusBadge status={request.status} />
      </Inline>
      <Stack gap="xs">
        <Text>{`Email: ${request.email}`}</Text>
        <Text>{`Company: ${request.company || NOT_GIVEN}`}</Text>
        <Text>{`What they need: ${PROJECT_TYPE_LABELS[request.projectType]}`}</Text>
        <Text>{`Budget: ${PROJECT_BUDGET_LABELS[request.budget]}`}</Text>
        <Text>{`Timeline: ${PROJECT_TIMELINE_LABELS[request.timeline]}`}</Text>
        <Text>{`Current website: ${request.websiteUrl || NOT_GIVEN}`}</Text>
        <Text size="sm" tone="muted">
          {`Received ${formatDateTime(request.createdAt)}`}
        </Text>
      </Stack>
      <Text preserveLines>{request.message}</Text>
      <Inline>
        <ButtonAnchor href={`mailto:${request.email}?subject=${encodeURIComponent(REPLY_SUBJECT)}`}>
          Reply by email
        </ButtonAnchor>
      </Inline>
      <Card>
        <ProjectRequestStatusForm requestId={request.id} status={request.status} />
      </Card>
    </Stack>
  );
}
