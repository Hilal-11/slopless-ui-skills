import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageShell } from "@/components/site/page-shell";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Pricing",
  description: "The core of SloplessUI will be free and open source. Paid plans come later.",
};

const plans = [
  {
    name: "Open source",
    price: "Free",
    description: "For anyone building with an AI agent.",
    features: ["Foundation and platform skills", "Core framework skills", "CLI", "Basic audit"],
    open: true,
  },
  {
    name: "Pro",
    price: "Later",
    description: "For people who ship often.",
    features: ["Every pattern, domain and preset", "Visual audit", "Fix mode", "MCP server"],
    open: false,
  },
  {
    name: "Team",
    price: "Later",
    description: "For companies with a design system.",
    features: [
      "Private registry",
      "Your design system as skills",
      "Pull request checks",
      "Shared profiles",
    ],
    open: false,
  },
];

export default function PricingPage() {
  return (
    <PageShell
      title="Pricing"
      description="The core will be free and open source. Pro and Team are planned, and their prices are not set."
    >
      <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
        {plans.map((plan) => (
          <li
            key={plan.name}
            className={cn(
              "flex flex-col rounded-xl border bg-surface-2 p-6 md:p-8",
              plan.open ? "border-line-strong" : "border-line-subtle",
            )}
          >
            <div className="flex h-6 items-center justify-between">
              <h2 className="type-title text-fg">{plan.name}</h2>
              {plan.open ? null : <Badge>Planned</Badge>}
            </div>
            <p className="mt-6 font-display text-[44px] leading-none font-semibold tracking-[-0.035em] text-fg-strong">
              {plan.price}
            </p>
            <p className="mt-4 text-[15px] text-fg-muted">{plan.description}</p>
            <ul className="mt-8 mb-10 grid gap-3">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-fg">
                  <Check
                    aria-hidden
                    strokeWidth={1.5}
                    className="mt-1 size-4 shrink-0 text-fg-muted"
                  />
                  {feature}
                </li>
              ))}
            </ul>
            <ButtonLink
              href={plan.open ? "/docs" : "/changelog"}
              variant={plan.open ? "primary" : "secondary"}
              className="mt-auto"
            >
              {plan.open ? "Get started" : "Follow progress"}
            </ButtonLink>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
