import type { Metadata } from "next";
import { Stack } from "@/shared/layout/Stack";
import { Card } from "@/shared/ui/Card";
import { Heading } from "@/shared/ui/Heading";
import { Text } from "@/shared/ui/Text";
import { requireAdmin } from "@/features/auth/session";
import { WalletSettingsForm } from "@/features/settings/components/admin/WalletSettingsForm";
import { getWalletSettings } from "@/features/settings/settings.service";
import { WALLET_PAYMENTS_ENABLED } from "@/features/wallet-payments/wallet-payment.constants";

export const metadata: Metadata = {
  title: "Settings · Bochke",
  robots: { index: false },
};

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = WALLET_PAYMENTS_ENABLED ? await getWalletSettings() : null;

  return (
    <Stack>
      <Heading level={1}>Settings</Heading>
      {settings === null ? (
        <Text>There are no settings to change right now.</Text>
      ) : (
        <Card>
          <Stack>
            <Heading level={2}>Wallet payments</Heading>
            <WalletSettingsForm settings={settings} />
          </Stack>
        </Card>
      )}
    </Stack>
  );
}
