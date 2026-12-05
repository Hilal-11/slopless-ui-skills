"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { Menu } from "@base-ui/react/menu";
import {
  ArrowUpRight,
  Bug,
  ChevronsUpDown,
  House,
  LogIn,
  LogOut,
  Monitor,
  Moon,
  Newspaper,
  Sun,
  User,
} from "lucide-react";
import { GitHubMark } from "@/components/site/github-mark";
import { site } from "@/lib/site";
import { getTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

export interface AccountUser {
  name: string;
  email: string;
}

const item =
  "flex h-9 w-full cursor-default items-center gap-2.5 rounded-sm px-2.5 text-[13px] font-medium text-fg-muted outline-none select-none data-highlighted:bg-fg-strong/[0.08] data-highlighted:text-fg-strong [&_svg]:size-4 [&_svg]:shrink-0";

const themes: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
];

function Avatar({ user }: { user?: AccountUser }) {
  const initials = user?.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface-3 text-[12px] font-medium text-fg-muted">
      {initials ?? <User aria-hidden strokeWidth={1.5} className="size-4" />}
    </span>
  );
}

function External({ href, icon, children }: { href: string; icon: ReactNode; children: ReactNode }) {
  return (
    <Menu.LinkItem href={href} target="_blank" rel="noopener" className={item}>
      {icon}
      <span className="flex-1">{children}</span>
      <ArrowUpRight aria-hidden strokeWidth={1.5} className="text-fg-subtle" />
      <span className="sr-only">(opens in a new tab)</span>
    </Menu.LinkItem>
  );
}

/**
 * The account row at the bottom of the docs sidebar, and everything that hangs off it:
 * sign in, theme, GitHub and the changelog. Accounts are not built yet, so the docs pass
 * no user; once sessions exist, pass the signed-in user and a sign-out handler.
 */
export function AccountMenu({
  user,
  onSignOut,
  onNavigate,
}: {
  user?: AccountUser;
  onSignOut?: () => void;
  onNavigate?: () => void;
}) {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, getTheme, () => "system");

  return (
    <Menu.Root>
      <Menu.Trigger className="flex w-full items-center gap-2.5 rounded-md border border-line bg-surface-1 p-2 text-left transition-colors duration-100 hover:border-line-strong hover:bg-surface-2 data-popup-open:border-line-strong data-popup-open:bg-surface-2">
        <Avatar user={user} />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-medium text-fg">{user ? user.name : "Not signed in"}</span>
          <span className="block truncate text-xs text-fg-muted">{user ? user.email : "Account and settings"}</span>
        </span>
        <ChevronsUpDown aria-hidden strokeWidth={1.5} className="size-4 shrink-0 text-fg-muted" />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner side="top" align="start" sideOffset={8} className="z-[60] outline-none">
          <Menu.Popup className="w-(--anchor-width) min-w-[236px] origin-(--transform-origin) rounded-lg border border-line bg-surface-2 p-1 shadow-float outline-none transition-[opacity,transform] duration-150 ease-out data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0">
            <div className="flex items-center gap-2.5 px-2 py-2">
              <Avatar user={user} />
              <span className="min-w-0">
                <span className="block truncate text-[13px] font-medium text-fg">{user ? user.name : "Not signed in"}</span>
                <span className="block truncate text-xs text-fg-muted">
                  {user ? user.email : "Accounts are coming soon"}
                </span>
              </span>
            </div>
            <Menu.Separator className="my-1 h-px bg-line-subtle" />

            {user ? (
              <>
                <Menu.LinkItem render={<Link href="/account" />} onClick={onNavigate} className={item}>
                  <User aria-hidden strokeWidth={1.5} />
                  Profile
                </Menu.LinkItem>
                <Menu.Item onClick={onSignOut} className={item}>
                  <LogOut aria-hidden strokeWidth={1.5} />
                  Log out
                </Menu.Item>
              </>
            ) : (
              <Menu.LinkItem render={<Link href="/login" />} onClick={onNavigate} className={item}>
                <LogIn aria-hidden strokeWidth={1.5} />
                Log in
              </Menu.LinkItem>
            )}

            <Menu.Separator className="my-1 h-px bg-line-subtle" />
            <Menu.Group>
              <div className="flex items-center justify-between gap-3 py-1 pr-1 pl-2.5">
                <Menu.GroupLabel className="text-[13px] font-medium text-fg-muted">Appearance</Menu.GroupLabel>
                <Menu.RadioGroup
                  value={theme}
                  onValueChange={(value: Theme) => setTheme(value)}
                  className="flex gap-0.5 rounded-full bg-surface-3 p-0.5"
                >
                  {themes.map(({ value, label, icon: Icon }) => (
                    <Menu.RadioItem
                      key={value}
                      value={value}
                      closeOnClick={false}
                      aria-label={`${label} theme`}
                      className="flex size-7 items-center justify-center rounded-full text-fg-muted outline-none transition-colors duration-100 data-checked:bg-canvas data-checked:text-fg data-highlighted:text-fg-strong data-highlighted:ring-1 data-highlighted:ring-line-strong"
                    >
                      <Icon aria-hidden strokeWidth={1.5} className="size-3.5" />
                    </Menu.RadioItem>
                  ))}
                </Menu.RadioGroup>
              </div>
            </Menu.Group>

            <Menu.Separator className="my-1 h-px bg-line-subtle" />
            <External href={site.github} icon={<GitHubMark className="size-4" />}>
              Contribute on GitHub
            </External>
            <External href={`${site.github}/issues/new`} icon={<Bug aria-hidden strokeWidth={1.5} />}>
              Report an issue
            </External>
            <Menu.LinkItem render={<Link href="/changelog" />} onClick={onNavigate} className={item}>
              <Newspaper aria-hidden strokeWidth={1.5} />
              Changelog
            </Menu.LinkItem>
            <Menu.LinkItem render={<Link href="/" />} onClick={onNavigate} className={item}>
              <House aria-hidden strokeWidth={1.5} />
              SloplessUI home
            </Menu.LinkItem>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}
