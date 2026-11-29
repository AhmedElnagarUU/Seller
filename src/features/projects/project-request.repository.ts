import { connectDB } from "@/shared/db/connect";
import { parseObjectId } from "@/shared/db/ids";
import type { ProjectRequestStatus } from "@/features/projects/project-request.constants";
import { ProjectRequestModel, type ProjectRequestRecord } from "@/features/projects/project-request.model";
import type { ProjectRequestInput } from "@/features/projects/project-request.types";

// Inserts a request: status "new".
export async function insertProjectRequest(input: ProjectRequestInput, ip: string): Promise<ProjectRequestRecord> {
  await connectDB();
  const created = await ProjectRequestModel.create({ ...input, ip });
  return created.toObject();
}

// How many requests this IP created at or after `since`.
export async function countProjectRequestsSince(ip: string, since: Date): Promise<number> {
  await connectDB();
  return ProjectRequestModel.countDocuments({ ip, createdAt: { $gte: since } });
}

// Finds a request by id, or null (also when the id is not a valid id).
export async function findProjectRequestById(id: string): Promise<ProjectRequestRecord | null> {
  const objectId = parseObjectId(id);
  if (!objectId) return null;
  await connectDB();
  return ProjectRequestModel.findById(objectId).lean<ProjectRequestRecord>();
}

// One page (page 1 is the first) of all requests, newest first.
export async function findProjectRequestPage(page: number, pageSize: number): Promise<ProjectRequestRecord[]> {
  await connectDB();
  return ProjectRequestModel.find()
    .sort({ createdAt: -1, _id: -1 })
    .skip((page - 1) * pageSize)
    .limit(pageSize)
    .lean<ProjectRequestRecord[]>();
}

export async function countProjectRequests(): Promise<number> {
  await connectDB();
  return ProjectRequestModel.countDocuments();
}

// The number of requests with this status (the menu badge).
export async function countProjectRequestsByStatus(status: ProjectRequestStatus): Promise<number> {
  await connectDB();
  return ProjectRequestModel.countDocuments({ status });
}

// Sets the status. Returns the updated row, or null when the request is missing.
export async function setProjectRequestStatus(
  id: string,
  status: ProjectRequestStatus,
): Promise<ProjectRequestRecord | null> {
  const objectId = parseObjectId(id);
  if (!objectId) return null;
  await connectDB();
  return ProjectRequestModel.findByIdAndUpdate(
    objectId,
    { $set: { status } },
    { returnDocument: "after" },
  ).lean<ProjectRequestRecord>();
}
