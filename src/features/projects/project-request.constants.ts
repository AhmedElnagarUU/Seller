export const PROJECT_TYPES = ["new-theme", "customize-theme", "landing-page", "other"] as const;
export type ProjectType = (typeof PROJECT_TYPES)[number];

export const PROJECT_BUDGETS = ["under-500", "500-1500", "1500-5000", "over-5000", "not-sure"] as const;
export type ProjectBudget = (typeof PROJECT_BUDGETS)[number];

export const PROJECT_TIMELINES = ["asap", "1-month", "1-3-months", "flexible"] as const;
export type ProjectTimeline = (typeof PROJECT_TIMELINES)[number];

export const PROJECT_REQUEST_STATUSES = ["new", "replied", "closed"] as const;
export type ProjectRequestStatus = (typeof PROJECT_REQUEST_STATUSES)[number];

export const PROJECT_NAME_MIN = 2; // 03 §22
export const PROJECT_NAME_MAX = 80;
export const PROJECT_COMPANY_MAX = 80;
export const PROJECT_WEBSITE_MAX = 300;
export const PROJECT_MESSAGE_MIN = 20;
export const PROJECT_MESSAGE_MAX = 3000;
export const PROJECT_REQUESTS_PER_PAGE = 20; // 02 §7

export const PROJECT_LIMIT_PER_HOUR = 3; // D-165: at most 3 requests per IP per hour
export const PROJECT_LIMIT_WINDOW_HOURS = 1;

// The hidden spam trap field of the form (D-165). Real visitors never see it.
export const PROJECT_HONEYPOT_FIELD = "website2";

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  "new-theme": "New custom theme",
  "customize-theme": "Changes to a Bochke theme",
  "landing-page": "Landing page",
  other: "Something else",
};

export const PROJECT_BUDGET_LABELS: Record<ProjectBudget, string> = {
  "under-500": "Under $500",
  "500-1500": "$500 – $1,500",
  "1500-5000": "$1,500 – $5,000",
  "over-5000": "Over $5,000",
  "not-sure": "Not sure yet",
};

export const PROJECT_TIMELINE_LABELS: Record<ProjectTimeline, string> = {
  asap: "As soon as possible",
  "1-month": "Within a month",
  "1-3-months": "1–3 months",
  flexible: "Flexible",
};

export const PROJECT_STATUS_LABELS: Record<ProjectRequestStatus, string> = {
  new: "New",
  replied: "Replied",
  closed: "Closed",
};

export const PROJECT_MESSAGES = {
  nameLength: "Enter your name (2–80 characters).",
  email: "Enter a valid email address.",
  companyLength: "Use at most 80 characters for the company.",
  choose: "Choose one of the options.",
  websiteUrl: "Enter a website address starting with https://",
  messageLength: "Tell us a bit more (at least 20 characters).",
  rateLimited: "Too many requests. Please try again later.",
  notFound: "Request not found.",
  adminEmpty: "No requests yet.",
} as const;

export const PROJECT_SENT_MESSAGE_PREFIX = "Thanks! Your request was sent. We'll reply to ";
export const PROJECT_SENT_MESSAGE_SUFFIX = " within 1–2 business days.";
