import { Button, Section, Text } from "@react-email/components";
import { env } from "@/shared/config/env";
import { EMAIL_BUTTON_STYLE, EMAIL_PARAGRAPH_STYLE, EmailLayout } from "@/features/emails/templates/EmailLayout";
import {
  PROJECT_BUDGET_LABELS,
  PROJECT_TIMELINE_LABELS,
  PROJECT_TYPE_LABELS,
} from "@/features/projects/project-request.constants";
import type { ProjectRequestDTO } from "@/features/projects/project-request.types";

const NOT_GIVEN = "—";

type ProjectRequestEmailProps = {
  request: ProjectRequestDTO;
};

// Tells the owner about a new custom theme request. The message keeps its line breaks.
export function ProjectRequestEmail({ request }: ProjectRequestEmailProps) {
  const lines = [
    `Name: ${request.name}`,
    `Email: ${request.email}`,
    `Company: ${request.company || NOT_GIVEN}`,
    `What they need: ${PROJECT_TYPE_LABELS[request.projectType]}`,
    `Budget: ${PROJECT_BUDGET_LABELS[request.budget]}`,
    `Timeline: ${PROJECT_TIMELINE_LABELS[request.timeline]}`,
    `Current website: ${request.websiteUrl || NOT_GIVEN}`,
  ];
  return (
    <EmailLayout preview={`New project request from ${request.name}`}>
      <Text style={EMAIL_PARAGRAPH_STYLE}>A visitor sent a custom theme request. Reply to this email to answer them.</Text>
      {lines.map((line) => (
        <Text key={line} style={{ ...EMAIL_PARAGRAPH_STYLE, margin: "4px 0" }}>
          {line}
        </Text>
      ))}
      <Text style={EMAIL_PARAGRAPH_STYLE}>Their message:</Text>
      <Text style={{ ...EMAIL_PARAGRAPH_STYLE, whiteSpace: "pre-wrap" }}>{request.message}</Text>
      <Section>
        <Button href={`${env.APP_URL}/admin/requests/${request.id}`} style={EMAIL_BUTTON_STYLE}>
          Open request
        </Button>
      </Section>
    </EmailLayout>
  );
}
