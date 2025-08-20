import { LoginForm } from "@/components/auth/login-form";
import { PageHeader } from "@/components/shared/page-header";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center">
      <PageHeader
        title="Account Login"
        description="Securely access your D-Identity dashboard. Choose your preferred method to sign in."
      />
      <LoginForm />
    </div>
  );
}
