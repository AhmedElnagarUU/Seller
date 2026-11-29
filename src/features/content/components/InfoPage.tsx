import { Measure } from "@/shared/layout/Measure";
import { Section } from "@/shared/layout/Section";
import { MarkdownText } from "@/shared/ui/MarkdownText";
import { PageHero } from "@/shared/ui/PageHero";
import type { InfoPageDTO } from "@/features/content/content.types";

type InfoPageProps = {
  page: InfoPageDTO;
  // Small label above the title. Legal pages keep the default.
  eyebrow?: string;
  // One line under the title.
  lead?: string;
  // Extra sections shown after the text (the About page uses this).
  children?: React.ReactNode;
};

export function InfoPage({ page, eyebrow = "Legal", lead, children }: InfoPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={page.title}>
        {lead ? <p>{lead}</p> : null}
      </PageHero>
      <Section noBorder>
        <Measure>
          <MarkdownText>{page.markdown}</MarkdownText>
        </Measure>
      </Section>
      {children}
    </>
  );
}
