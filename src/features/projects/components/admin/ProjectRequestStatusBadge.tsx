import { Badge } from "@/shared/ui/Badge";
import { PROJECT_STATUS_LABELS, type ProjectRequestStatus } from "@/features/projects/project-request.constants";

const STATUS_TONES = { new: "warning", replied: "success", closed: "neutral" } as const;

export function ProjectRequestStatusBadge({ status }: { status: ProjectRequestStatus }) {
  return <Badge tone={STATUS_TONES[status]}>{PROJECT_STATUS_LABELS[status]}</Badge>;
}
