import { z } from "zod";
import { OBJECT_ID_PATTERN } from "@/features/themes/theme.constants";
import {
  PROJECT_BUDGETS,
  PROJECT_COMPANY_MAX,
  PROJECT_MESSAGES,
  PROJECT_MESSAGE_MAX,
  PROJECT_MESSAGE_MIN,
  PROJECT_NAME_MAX,
  PROJECT_NAME_MIN,
  PROJECT_REQUEST_STATUSES,
  PROJECT_TIMELINES,
  PROJECT_TYPES,
  PROJECT_WEBSITE_MAX,
} from "@/features/projects/project-request.constants";

const HTTPS_PREFIX = "https://";

function isHttpsUrl(value: string): boolean {
  if (!value.startsWith(HTTPS_PREFIX)) return false;
  return URL.canParse(value);
}

// Empty means "no website". A filled value must be an https address.
const websiteUrlField = z
  .string()
  .trim()
  .max(PROJECT_WEBSITE_MAX, PROJECT_MESSAGES.websiteUrl)
  .refine((value) => value === "" || isHttpsUrl(value), PROJECT_MESSAGES.websiteUrl);

export const projectRequestInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(PROJECT_NAME_MIN, PROJECT_MESSAGES.nameLength)
    .max(PROJECT_NAME_MAX, PROJECT_MESSAGES.nameLength),
  email: z.string().trim().pipe(z.email(PROJECT_MESSAGES.email)),
  company: z.string().trim().max(PROJECT_COMPANY_MAX, PROJECT_MESSAGES.companyLength),
  projectType: z.enum(PROJECT_TYPES, PROJECT_MESSAGES.choose),
  budget: z.enum(PROJECT_BUDGETS, PROJECT_MESSAGES.choose),
  timeline: z.enum(PROJECT_TIMELINES, PROJECT_MESSAGES.choose),
  websiteUrl: websiteUrlField,
  message: z
    .string()
    .trim()
    .min(PROJECT_MESSAGE_MIN, PROJECT_MESSAGES.messageLength)
    .max(PROJECT_MESSAGE_MAX, PROJECT_MESSAGES.messageLength),
});

export const projectRequestStatusSchema = z.object({
  id: z.string().regex(OBJECT_ID_PATTERN, PROJECT_MESSAGES.notFound),
  status: z.enum(PROJECT_REQUEST_STATUSES, PROJECT_MESSAGES.choose),
});

// The query of /admin/requests. A bad value falls back to page 1.
export const projectRequestSearchParamsSchema = z.object({
  page: z.coerce.number().int().min(1).catch(1),
});
