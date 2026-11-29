import { AdminShell } from "@/shared/layout/AdminShell";
import { requireAdmin } from "@/features/auth/session";
import { countNewFeedback } from "@/features/feedback/feedback.service";
import { countNewRequests } from "@/features/projects/project-request.service";
import { countSubmittedWalletPayments } from "@/features/wallet-payments/wallet-payment-review.service";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const [waitingWalletPayments, newFeedback, newRequests] = await Promise.all([
    countSubmittedWalletPayments(),
    countNewFeedback(),
    countNewRequests(),
  ]);
  return (
    <AdminShell
      badges={{
        "/admin/wallet-payments": waitingWalletPayments,
        "/admin/feedback": newFeedback,
        "/admin/requests": newRequests,
      }}
    >
      {children}
    </AdminShell>
  );
}
