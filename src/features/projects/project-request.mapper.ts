import type { ProjectRequestRecord } from "@/features/projects/project-request.model";
import type { ProjectRequestDTO, ProjectRequestListItemDTO } from "@/features/projects/project-request.types";

export function toProjectRequestListItemDTO(record: ProjectRequestRecord): ProjectRequestListItemDTO {
  return {
    id: record._id.toString(),
    name: record.name,
    projectType: record.projectType,
    budget: record.budget,
    timeline: record.timeline,
    status: record.status,
    createdAt: record.createdAt,
  };
}

// The ip is not part of the DTO: it is only used for the limit.
export function toProjectRequestDTO(record: ProjectRequestRecord): ProjectRequestDTO {
  return {
    ...toProjectRequestListItemDTO(record),
    email: record.email,
    company: record.company,
    websiteUrl: record.websiteUrl,
    message: record.message,
  };
}
