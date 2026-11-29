import type {
  ProjectBudget,
  ProjectRequestStatus,
  ProjectTimeline,
  ProjectType,
} from "@/features/projects/project-request.constants";

// What the visitor sends (after validation). `company` and `websiteUrl` are "" when empty.
export type ProjectRequestInput = {
  name: string;
  email: string;
  company: string;
  projectType: ProjectType;
  budget: ProjectBudget;
  timeline: ProjectTimeline;
  websiteUrl: string;
  message: string;
};

export type ProjectRequestListItemDTO = {
  id: string;
  name: string;
  projectType: ProjectType;
  budget: ProjectBudget;
  timeline: ProjectTimeline;
  status: ProjectRequestStatus;
  createdAt: Date;
};

export type ProjectRequestPageDTO = {
  items: ProjectRequestListItemDTO[];
  page: number;
  totalPages: number;
  total: number;
};

export type ProjectRequestDTO = ProjectRequestListItemDTO & {
  email: string;
  company: string;
  websiteUrl: string;
  message: string;
};
