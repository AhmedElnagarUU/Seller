import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, FileArchive, Infinity as InfinityIcon, MonitorPlay, ShieldCheck } from "lucide-react";
import { Section } from "@/shared/layout/Section";
import { ButtonLink } from "@/shared/ui/ButtonLink";
import { CtaBand } from "@/shared/ui/CtaBand";
import { FeatureGrid } from "@/shared/ui/FeatureGrid";
import { Reveal } from "@/shared/ui/Reveal";
import { SectionHead } from "@/shared/ui/SectionHead";
import { InfoPage } from "@/features/content/components/InfoPage";
import { getInfoPage } from "@/features/content/content.service";

export async function generateMetadata(): Promise<Metadata> {
  return { title: "About · Bochke" };
}

const PRINCIPLES = [
  {
    icon: InfinityIcon,
    title: "Pay once",
    text: "One payment per theme. No subscription and no renewal, so the price you see is the price you pay.",
  },
  {
    icon: FileArchive,
    title: "Lifetime updates",
    text: "Every future version of a theme you own is a free download, announced by email with a changelog.",
  },
  {
    icon: MonitorPlay,
    title: "See it first",
    text: "Live demos, screenshots, requirements and a public changelog on every theme page before you buy.",
  },
  {
    icon: ShieldCheck,
    title: "Plain terms",
    text: "One standard license that covers unlimited sites you own or build for clients. No license keys.",
  },
];

export default async function AboutPage() {
  const page = await getInfoPage("about");
  if (!page) notFound();
  return (
    <InfoPage
      page={page}
      eyebrow="Our story"
      lead="An independent shop for carefully built WordPress themes. Buy once, download the .zip, and keep every update."
    >
      <Section tone="raised">
        <Reveal>
          <SectionHead
            eyebrow="What we stand for"
            index="01"
            title={
              <>
                Simple deal. <em>No surprises.</em>
              </>
            }
          />
          <FeatureGrid items={PRINCIPLES} />
        </Reveal>
      </Section>
      <Section>
        <Reveal>
          <CtaBand
            title={
              <>
                Find your next <em>theme.</em>
              </>
            }
            text="Browse the collection, open a live demo and pay once for a theme that keeps getting better."
          >
            <ButtonLink href="/themes" size="lg" trailingIcon={ArrowRight}>
              Browse themes
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" variant="secondary">
              Contact us
            </ButtonLink>
          </CtaBand>
        </Reveal>
      </Section>
    </InfoPage>
  );
}
