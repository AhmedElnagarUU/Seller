import { AuthShell } from "@/shared/layout/AuthShell";
import { Stack } from "@/shared/layout/Stack";
import { Card } from "@/shared/ui/Card";
import { Heading } from "@/shared/ui/Heading";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";

export default function ForgotPasswordPage() {
  return (
    <AuthShell
      eyebrow="Account help"
      headline={
        <>
          Back in <em>a minute.</em>
        </>
      }
      points={["We email you a link to choose a new password", "Use the link from the email we send you"]}
    >
      <Card padding="lg">
        <Stack gap="lg">
          <Heading level={1}>Reset your password</Heading>
          <ForgotPasswordForm />
        </Stack>
      </Card>
    </AuthShell>
  );
}
