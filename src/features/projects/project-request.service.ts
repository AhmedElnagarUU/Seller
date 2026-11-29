import { AppError } from "@/shared/errors";
import { now } from "@/shared/lib/clock";
import { sendProjectRequestEmail } from "@/features/emails/email.service";
import {
  PROJECT_LIMIT_PER_HOUR,
  PROJECT_LIMIT_WINDOW_HOURS,
  PROJECT_MESSAGES,
  PROJECT_REQUESTS_PER_PAGE,
  type ProjectRequestStatus,
} from "@/features/projects/project-request.constants";
import { toProjectRequestDTO, toProjectRequestListItemDTO } from "@/features/projects/project-request.mapper";
import * as projectRequestRepository from "@/features/projects/project-request.repository";
import type {
  ProjectRequestDTO,
  ProjectRequestInput,
  ProjectRequestPageDTO,
} from "@/features/projects/project-request.types";

const MILLISECONDS_PER_HOUR = 60 * 60 * 1000;

type SubmissionContext = {
  ip: string;
  // The value of the hidden spam trap field. Anything but "" means a bot.
  honeypot: string;
};

// Saves a custom theme request and emails the owner (D-164). At most 3 requests per IP per hour (D-165).
// A bot (filled honeypot) gets the same success answer, but nothing is saved or sent. A failed email is
// logged and does not fail the request.
export async function createProjectRequest(
  input: ProjectRequestInput,
  context: SubmissionContext,
): Promise<{ id: string | null }> {
  if (context.honeypot !== "") return { id: null };
  const since = new Date(now().getTime() - PROJECT_LIMIT_WINDOW_HOURS * MILLISECONDS_PER_HOUR);
  const recentCount = await projectRequestRepository.countProjectRequestsSince(context.ip, since);
  if (recentCount >= PROJECT_LIMIT_PER_HOUR) throw new AppError("RATE_LIMITED", PROJECT_MESSAGES.rateLimited);
  const created = await projectRequestRepository.insertProjectRequest(input, context.ip);
  try {
    await sendProjectRequestEmail({ request: toProjectRequestDTO(created) });
  } catch {
    // Never log the error object: it could carry the visitor's message.
    console.error("createProjectRequest email failed");
  }
  return { id: created._id.toString() };
}

// One page of all requests, newest first.
export async function listProjectRequests(input: { page: number }): Promise<ProjectRequestPageDTO> {
  const page = Math.max(1, input.page);
  const [records, total] = await Promise.all([
    projectRequestRepository.findProjectRequestPage(page, PROJECT_REQUESTS_PER_PAGE),
    projectRequestRepository.countProjectRequests(),
  ]);
  return {
    items: records.map(toProjectRequestListItemDTO),
    page,
    totalPages: Math.ceil(total / PROJECT_REQUESTS_PER_PAGE),
    total,
  };
}

// One request for the admin page, or null for an unknown or invalid id.
export async function getProjectRequest(id: string): Promise<ProjectRequestDTO | null> {
  const record = await projectRequestRepository.findProjectRequestById(id);
  return record ? toProjectRequestDTO(record) : null;
}

// Sets new / replied / closed. Unknown id: NOT_FOUND.
export async function updateProjectRequestStatus(id: string, status: ProjectRequestStatus): Promise<void> {
  const updated = await projectRequestRepository.setProjectRequestStatus(id, status);
  if (!updated) throw new AppError("NOT_FOUND", PROJECT_MESSAGES.notFound);
}

// The number of requests nobody handled yet (the admin menu badge).
export async function countNewRequests(): Promise<number> {
  return projectRequestRepository.countProjectRequestsByStatus("new");
}
