import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CenteredShell } from "@/shared/layout/CenteredShell";
import { Stack } from "@/shared/layout/Stack";
import { Card } from "@/shared/ui/Card";
import { Heading } from "@/shared/ui/Heading";
import { TextLink } from "@/shared/ui/TextLink";
import { requireUser } from "@/features/auth/session";
import { DownloadButton } from "@/features/downloads/components/DownloadButton";
import { getOrderForCheckout } from "@/features/orders/order.service";
import { checkoutSuccessSearchParamsSchema } from "@/features/payments/checkout.schemas";
import { SuccessWaiting } from "@/features/payments/components/SuccessWaiting";
import { listVersionsForTheme } from "@/features/versions/version.service";

export const metadata: Metadata = {
  title: "Payment · Bochke",
  robots: { index: false },
};

type CheckoutSuccessPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CheckoutSuccessPage({ searchParams }: CheckoutSuccessPageProps) {
  const user = await requireUser("/checkout/success");
  const { checkout_id: checkoutId } = checkoutSuccessSearchParamsSchema.parse(await searchParams);
  if (!checkoutId) redirect("/account/orders");
  const order = await getOrderForCheckout(user.id, checkoutId);
  if (!order) {
    return (
      <CenteredShell eyebrow="Payment">
        <Card padding="lg">
          <SuccessWaiting />
        </Card>
      </CenteredShell>
    );
  }
  const [newestVersion] = await listVersionsForTheme(order.themeId);

  return (
    <CenteredShell eyebrow="Payment received">
      <Card padding="lg">
        <Stack align="start">
          <Heading level={1}>{`Thank you! ${order.themeName} is yours.`}</Heading>
          {newestVersion ? (
            <DownloadButton versionId={newestVersion.id} label={`Download ${newestVersion.version}`} />
          ) : null}
          <TextLink href="/account/themes">My themes</TextLink>
        </Stack>
      </Card>
    </CenteredShell>
  );
}
