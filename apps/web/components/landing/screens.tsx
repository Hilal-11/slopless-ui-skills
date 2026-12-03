import type { ReactNode } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  LayoutDashboard,
  LoaderCircle,
  Plus,
  Rocket,
  ScrollText,
  Search,
  Settings,
  TriangleAlert,
  Users,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

/** A picture of an interface: announced once, never focusable. */
function Screen({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div role="img" aria-label={label} className="h-full">
      <div aria-hidden className={cn("h-full bg-surface-1 text-left select-none", className)}>
        {children}
      </div>
    </div>
  );
}

const icon = { strokeWidth: 1.5, className: "size-4 shrink-0" } as const;

const deployments = [
  ["9f3c1ab", "Fix empty state on invoices", "main", "Ready", "success", "1m 38s"],
  ["4e07d52", "Add seat limit to team plan", "main", "Building", "info", "0m 41s"],
  ["b81f6c0", "Move tokens to CSS variables", "design-tokens", "Ready", "success", "1m 52s"],
  ["27ad9e4", "Upgrade checkout form", "checkout", "Failed", "danger", "0m 58s"],
  ["c5520f8", "Show focus ring on table rows", "main", "Ready", "success", "1m 44s"],
  ["70be313", "Retry webhooks with backoff", "webhooks", "Ready", "success", "2m 06s"],
  ["e19a4d7", "Trim bundle on the pricing page", "main", "Ready", "success", "1m 29s"],
] as const;

const logs = [
  ["14:02:07", "Cloned northwind at 4e07d52"],
  ["14:02:09", "Restored build cache"],
  ["14:02:15", "Installed 412 packages"],
  ["14:02:22", "Type check passed"],
  ["14:02:31", "Compiled 38 routes"],
  ["14:02:40", "Collecting page data"],
] as const;

export function DashboardScreen() {
  return (
    <Screen label="Example dashboard with deployments and a build log" className="flex">
      <div className="hidden w-14 shrink-0 flex-col items-center gap-1 border-r border-line-subtle py-4 text-fg-muted md:flex">
        {[LayoutDashboard, Rocket, ScrollText, Users, Settings].map((Icon, i) => (
          <span
            key={i}
            className={cn(
              "flex size-10 items-center justify-center rounded-md",
              i === 1 && "bg-surface-4 text-fg",
            )}
          >
            <Icon {...icon} />
          </span>
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex h-14 items-center gap-2 border-b border-line-subtle px-5 text-sm md:px-8">
          <span className="text-fg-muted">Northwind</span>
          <span className="text-fg-subtle">/</span>
          <span className="font-medium text-fg">Deployments</span>
          <span className="ml-auto hidden h-9 w-56 items-center gap-2 rounded-md border border-line px-3 text-[13px] text-fg-muted lg:flex">
            <Search {...icon} /> Search deployments
          </span>
          <span className="ml-auto inline-flex h-9 items-center rounded-full bg-fg-strong px-4 font-medium text-canvas lg:ml-0">
            Deploy
          </span>
        </div>
        <div className="grid grid-cols-2 border-b border-line-subtle md:grid-cols-4">
          {[
            ["Ready", "5"],
            ["Building", "1"],
            ["Failed", "1"],
            ["Longest build", "2m 06s"],
          ].map(([label, value], i) => (
            <div
              key={label}
              className={cn(
                "border-line-subtle px-5 py-5 md:px-8",
                i % 2 === 1 && "border-l",
                i > 1 && "max-md:border-t",
                i === 2 && "md:border-l",
              )}
            >
              <p className="text-[13px] text-fg-muted">{label}</p>
              <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.02em] text-fg-strong tabular-nums">
                {value}
              </p>
            </div>
          ))}
        </div>
        <div className="grid xl:grid-cols-[1fr_360px]">
          <div className="px-5 pt-3 text-sm md:px-8">
            {deployments.map(([sha, message, branch, status, tone, time]) => (
              <div
                key={sha}
                className="grid h-13 grid-cols-[1fr_auto] items-center gap-4 border-b border-line-subtle md:grid-cols-[72px_1fr_140px_72px_64px]"
              >
                <span className="font-mono text-[13px] text-fg-muted max-md:hidden">{sha}</span>
                <span className="truncate text-fg">{message}</span>
                <span className="flex items-center gap-1.5 font-mono text-[13px] text-fg-muted max-md:hidden">
                  <GitBranch strokeWidth={1.5} className="size-3.5" /> {branch}
                </span>
                <Badge tone={tone} className="justify-self-start">
                  {status}
                </Badge>
                <span className="text-right font-mono text-[13px] text-fg-muted max-md:hidden">
                  {time}
                </span>
              </div>
            ))}
          </div>
          <div className="hidden border-l border-line-subtle p-6 font-mono text-[13px] leading-7 xl:block">
            <p className="pb-2 font-sans text-sm font-medium text-fg">Build log, 4e07d52</p>
            {logs.map(([time, line]) => (
              <p key={time} className="truncate text-fg">
                <span className="mr-3 text-fg-subtle">{time}</span>
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </Screen>
  );
}

function Phone({
  stack,
  className,
  children,
}: {
  stack: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("w-[288px] shrink-0", className)}>
      <p className="mb-4 text-center font-mono text-xs text-fg-muted">{stack}</p>
      <div className="h-[600px] overflow-hidden rounded-[40px] border border-line-strong bg-canvas p-2">
        <div className="h-full overflow-hidden rounded-[32px] bg-surface-2">
          <div className="flex h-11 items-center justify-between px-6 text-xs font-medium text-fg">
            <span className="tabular-nums">9:41</span>
            <span className="h-5 w-16 rounded-full bg-canvas" />
            <span className="h-2.5 w-5 rounded-[3px] border border-fg-muted" />
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

const orders = [
  ["#1048", "Walnut desk", "$480.00"],
  ["#1047", "Linen chair", "$220.00"],
  ["#1046", "Floor lamp", "$140.00"],
  ["#1045", "Wool rug", "$310.00"],
  ["#1044", "Oak shelf", "$190.00"],
] as const;

export function MobileScreen() {
  return (
    <Screen
      label="The same orders app on iOS, Android and React Native"
      className="flex justify-center gap-8 overflow-hidden pt-8 xl:gap-16"
    >
      <Phone stack="SwiftUI" className="max-md:hidden">
        <div className="px-5 pt-2">
          <p className="font-display text-[32px] leading-tight font-bold tracking-[-0.02em] text-fg-strong">
            Orders
          </p>
          <div className="mt-3 flex h-9 items-center gap-2 rounded-md bg-surface-4 px-3 text-[15px] text-fg-muted">
            <Search {...icon} /> Search
          </div>
          <div className="mt-4">
            {orders.map(([id, name, total]) => (
              <div
                key={id}
                className="flex h-16 items-center justify-between border-b border-line-subtle"
              >
                <div>
                  <p className="text-[15px] font-medium text-fg">{name}</p>
                  <p className="text-[13px] text-fg-muted">{id}</p>
                </div>
                <span className="flex items-center gap-1 text-[15px] text-fg-muted tabular-nums">
                  {total} <ChevronRight {...icon} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </Phone>
      <Phone stack="React Native">
        <div className="px-5">
          <div className="flex h-12 items-center text-[15px] font-medium text-fg">
            <ChevronLeft strokeWidth={1.5} className="-ml-1.5 size-5" /> Order #1048
          </div>
          <div className="mt-2 flex h-32 items-end rounded-lg bg-surface-4 p-4">
            <Badge tone="info">Out for delivery</Badge>
          </div>
          <p className="mt-5 font-display text-2xl font-semibold tracking-[-0.02em] text-fg-strong">
            Walnut desk
          </p>
          <p className="mt-1 text-[15px] text-fg-muted">Arrives today, 2 to 4 PM</p>
          <div className="mt-5 flex h-12 items-center justify-center rounded-full bg-fg-strong text-[15px] font-medium text-canvas">
            Track delivery
          </div>
          <div className="mt-6 border-t border-line-subtle text-[15px]">
            {[
              ["Subtotal", "$460.00"],
              ["Delivery", "$20.00"],
              ["Total", "$480.00"],
            ].map(([label, value]) => (
              <p
                key={label}
                className="flex h-11 items-center justify-between border-b border-line-subtle text-fg-muted"
              >
                {label} <span className="text-fg tabular-nums">{value}</span>
              </p>
            ))}
          </div>
        </div>
      </Phone>
      <Phone stack="Jetpack Compose" className="max-lg:hidden">
        <div className="relative h-[480px] px-4 pt-1">
          <p className="flex h-14 items-center text-[22px] text-fg-strong">Orders</p>
          <div className="flex gap-2 pb-3 text-sm">
            <span className="inline-flex h-8 items-center gap-1.5 rounded-sm bg-surface-4 px-3 text-fg">
              <Check strokeWidth={1.5} className="size-4" /> Open
            </span>
            <span className="inline-flex h-8 items-center rounded-sm border border-line px-3 text-fg-muted">
              Delivered
            </span>
          </div>
          {orders.slice(0, 4).map(([id, name, total]) => (
            <div key={id} className="flex h-[72px] items-center gap-4">
              <span className="flex size-10 items-center justify-center rounded-full bg-surface-4 text-sm text-fg">
                {name[0]}
              </span>
              <div className="flex-1">
                <p className="text-base text-fg">{name}</p>
                <p className="text-sm text-fg-muted">{id}</p>
              </div>
              <span className="text-sm text-fg-muted tabular-nums">{total}</span>
            </div>
          ))}
          <span className="absolute right-4 bottom-4 flex size-14 items-center justify-center rounded-lg bg-fg-strong text-canvas">
            <Plus strokeWidth={1.5} className="size-6" />
          </span>
        </div>
      </Phone>
    </Screen>
  );
}

const states = [
  { name: "Default", email: "", button: "Send invite" },
  { name: "Error", email: "ana@northwind", button: "Send invite" },
  { name: "Saving", email: "ana@northwind.dev", button: "Sending" },
  { name: "Success", email: "ana@northwind.dev", button: "Invite another" },
] as const;

export function FormScreen() {
  return (
    <Screen
      label="One invite form in its default, error, saving and success states"
      className="grid grid-cols-1 content-start md:grid-cols-2 xl:grid-cols-4 xl:content-stretch"
    >
      {states.map(({ name, email, button }, i) => {
        const error = name === "Error";
        const saving = name === "Saving";
        const done = name === "Success";
        return (
          <div
            key={name}
            className={cn(
              "border-line-subtle p-6 md:p-8",
              i > 0 && "xl:border-l",
              i % 2 === 1 && "md:border-l",
              i > 0 && "max-md:border-t",
              i > 1 && "md:max-xl:border-t",
            )}
          >
            <p className="font-mono text-xs text-fg-muted">{name}</p>
            <p className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-fg-strong">
              Invite a teammate
            </p>
            <p className="mt-2 text-sm leading-6 text-fg-muted">
              They get an email with a link to join Northwind.
            </p>
            <p className="mt-6 text-sm font-medium text-fg">Email</p>
            <div
              className={cn(
                "mt-2 flex h-11 items-center rounded-md border bg-surface-2 px-3 text-[15px]",
                error ? "border-danger" : "border-line-strong",
                email ? "text-fg" : "text-fg-subtle",
                saving && "opacity-50",
              )}
            >
              {email || "name@company.com"}
            </div>
            <p
              className={cn(
                "mt-2 flex min-h-5 items-center gap-1.5 text-[13px]",
                error ? "text-danger" : done ? "text-success" : "text-fg-muted",
              )}
            >
              {error ? <TriangleAlert strokeWidth={1.5} className="size-3.5" /> : null}
              {done ? <Check strokeWidth={1.5} className="size-3.5" /> : null}
              {error
                ? "Add the ending, such as .com"
                : done
                  ? "Invite sent to Ana"
                  : "One address at a time"}
            </p>
            <p className="mt-5 text-sm font-medium text-fg">Role</p>
            <div className="mt-2 grid grid-cols-2 gap-1 rounded-md bg-surface-3 p-1 text-sm">
              <span className="flex h-9 items-center justify-center rounded-sm bg-canvas font-medium text-fg">
                Member
              </span>
              <span className="flex h-9 items-center justify-center text-fg-muted">Admin</span>
            </div>
            <div
              className={cn(
                "mt-6 flex h-11 items-center justify-center gap-2 rounded-full text-[15px] font-medium",
                done ? "border border-line-strong text-fg" : "bg-fg-strong text-canvas",
                saving && "opacity-60",
              )}
            >
              {saving ? <LoaderCircle strokeWidth={1.5} className="size-4" /> : null}
              {button}
            </div>
          </div>
        );
      })}
    </Screen>
  );
}
