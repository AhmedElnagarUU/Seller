import type { Metadata } from "next";
import { requireUser } from "@/features/auth/session";
import { getAccountOverview } from "@/features/users/account.service";
import { AccountOverview } from "@/features/users/components/AccountOverview";
import { WALLET_PAYMENTS_ENABLED } from "@/features/wallet-payments/wallet-payment.constants";

export const metadata: Metadata = { title: "Account · Bochke", robots: { index: false } };

export default async function AccountPage() {
  const user = await requireUser("/account");
  const overview = await getAccountOverview(user.id);
  // Wallet payments are hidden (D-171): no wallet box on the overview.
  const walletHidden = WALLET_PAYMENTS_ENABLED ? overview : { ...overview, openWalletPayments: null };
  return <AccountOverview name={user.name} emailVerified={user.emailVerified} overview={walletHidden} />;
}
