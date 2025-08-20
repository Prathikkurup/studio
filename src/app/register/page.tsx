import { RegisterForm } from "@/components/auth/register-form";
import { PageHeader } from "@/components/shared/page-header";

export default function RegisterPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <PageHeader
        title="Voter Verification"
        description="Join the future of secure elections. Verify your identity with the power of blockchain."
      />
      <RegisterForm />
    </div>
  );
}
