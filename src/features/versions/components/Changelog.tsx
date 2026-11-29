import { formatDate } from "@/shared/lib/dates";
import { Inline } from "@/shared/layout/Inline";
import { Section } from "@/shared/layout/Section";
import { Stack } from "@/shared/layout/Stack";
import { Badge } from "@/shared/ui/Badge";
import { Card } from "@/shared/ui/Card";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { Heading } from "@/shared/ui/Heading";
import { Text } from "@/shared/ui/Text";
import { CHANGE_TYPE_LABELS } from "@/features/versions/version.constants";
import type { VersionDTO } from "@/features/versions/version.types";

type ChangelogProps = {
  versions: VersionDTO[];
};

// The public changelog of a theme, one card per version. Hidden when there are no versions.
export function Changelog({ versions }: ChangelogProps) {
  if (versions.length === 0) return null;

  return (
    <Section tone="raised">
      <Stack gap="xl">
        <Stack gap="md">
          <Eyebrow index="05">Every release</Eyebrow>
          <Heading level={2} size="title">
            Changelog
          </Heading>
        </Stack>
        <Stack gap="lg">
          {versions.map((version) => (
            <Card key={version.id} padding="lg">
              <Stack gap="md">
                <Heading level={3}>
                  {version.version} — {formatDate(version.releasedAt)}
                </Heading>
                {version.changes.map((change, index) => (
                  <Inline key={`${change.type}-${index}`} gap="sm" align="start">
                    <Badge>{CHANGE_TYPE_LABELS[change.type]}</Badge>
                    <Text>{change.text}</Text>
                  </Inline>
                ))}
              </Stack>
            </Card>
          ))}
        </Stack>
      </Stack>
    </Section>
  );
}
