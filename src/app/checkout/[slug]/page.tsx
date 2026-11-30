import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CenteredShell } from "@/shared/layout/CenteredShell";
import { Stack } from "@/shared/layout/Stack";
import { Card } from "@/shared/ui/Card";
import { requireVerifiedUser } from "@/features/auth/session";
import { CheckoutSummary } from "@/features/payments/components/CheckoutSummary";
import { CountryForm } from "@/features/payments/components/CountryForm";
import { CouponField } from "@/features/payments/components/CouponField";
import { PaymentMethodPicker } from "@/features/payments/components/PaymentMethodPicker";
import { checkoutSearchParamsSchema } from "@/features/payments/checkout.schemas";
import { getCheckoutPageData } from "@/features/payments/checkout.service";
import { WALLET_PAYMENTS_ENABLED } from "@/features/wallet-payments/wallet-payment.constants";

export const metadata: Metadata = {
  title: "Checkout · Bochke",
  robots: { index: false },
};

type CheckoutPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function CheckoutPage({ params, searchParams }: CheckoutPageProps) {
  const { slug } = await params;
  const { coupon } = checkoutSearchParamsSchema.parse(await searchParams);
  const user = await requireVerifiedUser("/checkout/" + slug);
  const couponCode = coupon === "" ? null : coupon;
  if (user.country === null) {
    return (
      <CenteredShell eyebrow="Checkout">
        <Card padding="lg">
          <CountryForm slug={slug} couponCode={couponCode} />
        </Card>
      </CenteredShell>
    );
  }
  const data = await getCheckoutPageData(user.id, slug, couponCode);
  if (data.kind === "not_found") notFound();
  if (data.kind === "owned") redirect("/account/themes");

  return (
    <CenteredShell eyebrow="Checkout">
      <Stack gap="lg">
        <CheckoutSummary theme={data.theme} quote={data.quote} finalPriceCents={data.finalPriceCents} />
        <CouponField slug={data.theme.slug} couponCode={data.couponCode} error={data.couponError} />
        <PaymentMethodPicker slug={data.theme.slug} couponCode={data.couponCode} wallet={WALLET_PAYMENTS_ENABLED ? data.wallet : null} />
      </Stack>
    </CenteredShell>
  );
}
