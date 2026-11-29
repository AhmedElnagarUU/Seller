import { Schema, model, models, type InferSchemaType, type Model, type Types } from "mongoose";
import {
  PROJECT_BUDGETS,
  PROJECT_COMPANY_MAX,
  PROJECT_MESSAGE_MAX,
  PROJECT_MESSAGE_MIN,
  PROJECT_NAME_MAX,
  PROJECT_NAME_MIN,
  PROJECT_REQUEST_STATUSES,
  PROJECT_TIMELINES,
  PROJECT_TYPES,
  PROJECT_WEBSITE_MAX,
} from "@/features/projects/project-request.constants";

// One custom theme request from a visitor (docs/03-data-model.md section 22).
const projectRequestSchema = new Schema(
  {
    name: { type: String, required: true, trim: true, minlength: PROJECT_NAME_MIN, maxlength: PROJECT_NAME_MAX },
    // The address the owner replies to.
    email: { type: String, required: true, trim: true, lowercase: true },
    company: { type: String, default: "", trim: true, maxlength: PROJECT_COMPANY_MAX },
    projectType: { type: String, required: true, enum: PROJECT_TYPES },
    budget: { type: String, required: true, enum: PROJECT_BUDGETS },
    timeline: { type: String, required: true, enum: PROJECT_TIMELINES },
    // Empty string when the visitor gave none.
    websiteUrl: { type: String, default: "", trim: true, maxlength: PROJECT_WEBSITE_MAX },
    // `trim: true` removes only the ends; line breaks inside stay.
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: PROJECT_MESSAGE_MIN,
      maxlength: PROJECT_MESSAGE_MAX,
    },
    status: { type: String, required: true, enum: PROJECT_REQUEST_STATUSES, default: "new" },
    // Only for the limit of 3 requests per hour (D-165). "unknown" when it cannot be read.
    ip: { type: String, required: true },
  },
  { collection: "projectRequests", timestamps: true },
);

// The admin list: newest first, and the "new" count of the menu badge.
projectRequestSchema.index({ status: 1, createdAt: -1 });
// The hourly limit per IP.
projectRequestSchema.index({ ip: 1, createdAt: -1 });

export type ProjectRequestRecord = InferSchemaType<typeof projectRequestSchema> & { _id: Types.ObjectId };

// `models.ProjectRequest ||` stops hot reload from defining the model twice.
export const ProjectRequestModel =
  (models.ProjectRequest as Model<ProjectRequestRecord>) ||
  model<ProjectRequestRecord>("ProjectRequest", projectRequestSchema);
