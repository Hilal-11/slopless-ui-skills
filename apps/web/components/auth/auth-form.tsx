"use client";

import { useId, useState, type ComponentType, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Eye, EyeOff, Info, LoaderCircle, Lock, Mail, User } from "lucide-react";
import { GitHubMark } from "@/components/site/github-mark";
import { cn } from "@/lib/utils";

type Mode = "signin" | "signup";
type Values = { name: string; email: string; password: string };
type Errors = Partial<Record<keyof Values, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(mode: Mode, values: Values): Errors {
  const errors: Errors = {};
  if (mode === "signup" && !values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) errors.email = "Enter your email address.";
  else if (!EMAIL.test(values.email.trim())) errors.email = "Enter an email address like name@example.com.";
  if (!values.password) errors.password = "Enter a password.";
  else if (mode === "signup" && values.password.length < 8) errors.password = "Use 8 characters or more.";
  return errors;
}

/**
 * Accounts are not built yet, so every sign-in path ends here with a clear message
 * instead of a fake success. Replace this with the real auth call when it exists.
 */
async function requestAccount(): Promise<{ ok: false; reason: "closed" }> {
  return { ok: false, reason: "closed" };
}

function Field({
  icon: Icon,
  label,
  error,
  trailing,
  className,
  ...input
}: InputHTMLAttributes<HTMLInputElement> & {
  icon: ComponentType<{ className?: string; strokeWidth?: number; "aria-hidden"?: boolean }>;
  label: string;
  error?: string;
  trailing?: ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Icon aria-hidden strokeWidth={1.5} className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-fg-subtle" />
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={cn(
            "h-11 w-full rounded-[10px] border bg-canvas/60 pl-10 text-[15px] text-fg placeholder:text-fg-subtle transition-colors duration-[120ms] hover:border-line-strong focus:border-line-strong",
            trailing ? "pr-11" : "pr-3.5",
            error ? "border-danger/70 hover:border-danger focus:border-danger" : "border-line",
          )}
          {...input}
        />
        {trailing}
      </div>
      {error ? (
        <p id={errorId} className="mt-1.5 pl-1 text-[13px] text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function AuthForm({ mode }: { mode: Mode }) {
  const [values, setValues] = useState<Values>({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [pending, setPending] = useState<"email" | "github" | null>(null);
  const [closed, setClosed] = useState(false);
  const signup = mode === "signup";

  const update = (key: keyof Values, value: string) => {
    const next = { ...values, [key]: value };
    setValues(next);
    // Once a field has been left, fix-as-you-type keeps its message current.
    if (touched[key]) setErrors(validate(mode, next));
  };

  const blur = (key: keyof Values) => {
    setTouched((current) => ({ ...current, [key]: true }));
    setErrors((current) => ({ ...current, [key]: validate(mode, values)[key] }));
  };

  const run = async (via: "email" | "github") => {
    setPending(via);
    const result = await requestAccount();
    setPending(null);
    if (!result.ok) setClosed(true);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(mode, values);
    setErrors(found);
    setTouched({ name: true, email: true, password: true });
    const first = (Object.keys(found) as (keyof Values)[])[0];
    if (first) {
      event.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus();
      return;
    }
    void run("email");
  };

  return (
    <div>
      <button
        type="button"
        onClick={() => void run("github")}
        disabled={pending !== null}
        className="flex h-11 w-full items-center justify-center gap-2.5 rounded-[10px] bg-fg-strong text-[15px] font-medium text-canvas transition-[opacity,transform] duration-[120ms] hover:opacity-90 active:scale-[0.99] disabled:opacity-60"
      >
        {pending === "github" ? (
          <LoaderCircle aria-hidden strokeWidth={2} className="size-4 animate-spin" />
        ) : (
          <GitHubMark className="size-[18px]" />
        )}
        {signup ? "Sign up with GitHub" : "Continue with GitHub"}
      </button>

      <div className="my-6 flex items-center gap-3 text-[13px] text-fg-subtle">
        <span aria-hidden className="h-px flex-1 bg-line-subtle" />
        or with email
        <span aria-hidden className="h-px flex-1 bg-line-subtle" />
      </div>

      <form noValidate onSubmit={onSubmit} className="grid gap-3">
        {signup ? (
          <Field
            icon={User}
            label="Full name"
            name="name"
            autoComplete="name"
            placeholder="Full name"
            value={values.name}
            onChange={(event) => update("name", event.target.value)}
            onBlur={() => blur("name")}
            error={errors.name}
          />
        ) : null}
        <Field
          icon={Mail}
          label="Email address"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          placeholder="Email address"
          value={values.email}
          onChange={(event) => update("email", event.target.value)}
          onBlur={() => blur("email")}
          error={errors.email}
        />
        <Field
          icon={Lock}
          label="Password"
          name="password"
          type={showPassword ? "text" : "password"}
          autoComplete={signup ? "new-password" : "current-password"}
          placeholder={signup ? "Password (8+ characters)" : "Password"}
          value={values.password}
          onChange={(event) => update("password", event.target.value)}
          onBlur={() => blur("password")}
          error={errors.password}
          trailing={
            <button
              type="button"
              onClick={() => setShowPassword((value) => !value)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute top-1/2 right-1.5 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-fg-muted transition-colors duration-100 hover:bg-surface-3 hover:text-fg"
            >
              {showPassword ? (
                <EyeOff aria-hidden strokeWidth={1.5} className="size-4" />
              ) : (
                <Eye aria-hidden strokeWidth={1.5} className="size-4" />
              )}
            </button>
          }
        />

        <button
          type="submit"
          disabled={pending !== null}
          className="mt-2 flex h-11 w-full items-center justify-center gap-2 rounded-[10px] border border-line bg-surface-3 text-[15px] font-medium text-fg shadow-highlight transition-[background-color,border-color,transform] duration-[120ms] hover:border-line-strong hover:bg-surface-4 active:scale-[0.99] disabled:opacity-60"
        >
          {pending === "email" ? <LoaderCircle aria-hidden strokeWidth={2} className="size-4 animate-spin" /> : null}
          {signup ? "Create account" : "Sign in"}
        </button>
      </form>

      <div aria-live="polite">
        {closed ? (
          <div className="mt-4 flex gap-3 rounded-[10px] border border-line bg-surface-2 p-3.5 text-[13px] leading-5 text-fg-muted">
            <Info aria-hidden strokeWidth={1.5} className="mt-0.5 size-4 shrink-0 text-fg" />
            <p>
              <span className="font-medium text-fg">Accounts are not open yet.</span> Everything in SloplessUI works
              without one today.{" "}
              <Link href="/docs/installation" className="inline-flex items-center gap-0.5 font-medium text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                Read the installation guide
                <ArrowRight aria-hidden strokeWidth={1.5} className="size-3.5" />
              </Link>
            </p>
          </div>
        ) : null}
      </div>

      {signup ? (
        <p className="mt-5 text-center text-[13px] leading-5 text-fg-subtle">
          By signing up, you agree to our{" "}
          <Link href="/terms" className="text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
            Terms
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-fg-muted underline decoration-line-strong underline-offset-4 hover:text-fg">
            Privacy Policy
          </Link>
          .
        </p>
      ) : null}
    </div>
  );
}
