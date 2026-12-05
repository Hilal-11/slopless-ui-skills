import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Create your account",
  description: "SloplessUI accounts are coming soon. Everything works without one today.",
};

export default function SignupPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Accounts are coming soon. Everything works without one today."
      footer={
        <>
          Already have an account?{" "}
          <Link href="/login" className="font-medium text-fg-strong hover:underline hover:underline-offset-4">
            Sign in
          </Link>
        </>
      }
    >
      <AuthForm mode="signup" />
    </AuthShell>
  );
}
