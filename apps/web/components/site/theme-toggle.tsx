"use client";

import { useSyncExternalStore } from "react";
import { Monitor, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { getTheme, setTheme, subscribeTheme, type Theme } from "@/lib/theme";

export function ThemeToggle() {
  return (
    <button
      type="button"
      aria-label="Switch between light and dark theme"
      onClick={() =>
        setTheme(
          document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light",
        )
      }
      className="inline-flex size-9 items-center justify-center rounded-md text-fg-muted transition-colors duration-[120ms] hover:bg-surface-3 hover:text-fg active:scale-[0.98]"
    >
      <Sun aria-hidden strokeWidth={1.5} className="theme-dark-only size-[18px]" />
      <Moon aria-hidden strokeWidth={1.5} className="theme-light-only size-[18px]" />
    </button>
  );
}

const options: { value: Theme; label: string; icon: typeof Sun }[] = [
  { value: "system", label: "System theme", icon: Monitor },
  { value: "light", label: "Light theme", icon: Sun },
  { value: "dark", label: "Dark theme", icon: Moon },
];

export function ThemeSelect() {
  const theme = useSyncExternalStore<Theme>(subscribeTheme, getTheme, () => "system");
  return (
    <div role="group" aria-label="Theme" className="inline-flex gap-0.5 rounded-full bg-surface-3 p-1">
      {options.map(({ value, label, icon: Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={label}
          aria-pressed={theme === value}
          onClick={() => setTheme(value)}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-full transition-colors duration-[120ms]",
            theme === value ? "bg-canvas text-fg" : "text-fg-muted hover:text-fg",
          )}
        >
          <Icon aria-hidden strokeWidth={1.5} className="size-4" />
        </button>
      ))}
    </div>
  );
}
