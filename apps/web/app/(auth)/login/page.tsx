import type { Metadata } from "next";
import Link from "next/link";
import { AuthForm } from "@/components/auth/auth-form";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Sign in",
  description: "SloplessUI accounts are coming soon. Everything works without one today.",
};

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to SloplessUI. Accounts are coming soon."
      footer={
        <>
          New to SloplessUI?{" "}
          <Link href="/signup" className="font-medium text-fg-strong hover:underline hover:underline-offset-4">
            Create an account
          </Link>
        </>
      }
    >
      <AuthForm mode="signin" />
    </AuthShell>
  );
}
