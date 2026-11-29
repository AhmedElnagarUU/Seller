import type { Metadata } from "next";
import { LayoutTemplate, Mail, PencilRuler, Rocket } from "lucide-react";
import { env } from "@/shared/config/env";
import { Section } from "@/shared/layout/Section";
import { SplitLayout } from "@/shared/layout/SplitLayout";
import { Stack } from "@/shared/layout/Stack";
import { Card } from "@/shared/ui/Card";
import { FeatureCard } from "@/shared/ui/FeatureCard";
import { Heading } from "@/shared/ui/Heading";
import { NumberedSteps } from "@/shared/ui/NumberedSteps";
import { PageHero } from "@/shared/ui/PageHero";
import { Text } from "@/shared/ui/Text";
import { TextLink } from "@/shared/ui/TextLink";
import { getCurrentUser } from "@/features/auth/session";
import { ProjectRequestForm } from "@/features/projects/components/ProjectRequestForm";

export const metadata: Metadata = {
  title: "Contact · Bochke",
  description: "Request a custom WordPress theme, or ask a question before or after buying.",
};

const HOW_IT_WORKS_STEPS = [
  { title: "Send your request", text: "Tell us about your project with the form: goals, pages, budget and timeline." },
  { title: "Get a quote by email", text: "We reply by email. There is no payment or chat on this site." },
  {
    title: "We design and build",
    text: "Your theme is made for your brand, or your changes are added to a Bochke theme.",
  },
  { title: "You launch", text: "You receive the finished theme and put it live on your site." },
];

export default async function ContactPage() {
  const user = await getCurrentUser();
  return (
    <>
      <PageHero eyebrow="Custom work" title="Let's build your theme">
        <p>
          Need a WordPress theme made just for your brand, or changes to one of ours? Tell us about your project and
          we&apos;ll reply within 1–2 business days.
        </p>
      </PageHero>
      <Section noBorder>
        <SplitLayout
          alignStart
          start={
            <Card padding="lg">
              <ProjectRequestForm />
            </Card>
          }
          end={
            <Stack gap="xl">
              <Stack>
                <FeatureCard icon={PencilRuler} title="Custom themes">
                  Designed and built from scratch for your brand.
                </FeatureCard>
                <FeatureCard icon={LayoutTemplate} title="Theme changes">
                  New sections, layouts or features added to a Bochke theme.
                </FeatureCard>
                <FeatureCard icon={Rocket} title="Landing pages">
                  Fast, focused pages for a launch or campaign.
                </FeatureCard>
              </Stack>
              <Stack gap="lg">
                <Heading level={2}>How it works</Heading>
                <NumberedSteps steps={HOW_IT_WORKS_STEPS} />
              </Stack>
              <FeatureCard icon={Mail} title="Prefer email?">
                Write to <TextLink href={`mailto:${env.SUPPORT_EMAIL}`}>{env.SUPPORT_EMAIL}</TextLink>. Questions about
                a theme you own or are thinking of buying are welcome too.
              </FeatureCard>
              {user ? (
                <Text size="sm" tone="muted">
                  Have feedback about the store? <TextLink href="/account/feedback">Send feedback</TextLink>
                </Text>
              ) : null}
            </Stack>
          }
        />
      </Section>
    </>
  );
}
