"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BrandMark } from "@/components/landing/brand-mark";
import { cn } from "@/lib/utils";

export type PillAgent = {
  name: string;
  href: string;
  /** Two or three words: how this agent takes a skill. */
  note: string;
  path: string;
  /** The brand's own colours: the circle, and the mark on it. */
  background: string;
  foreground: string;
  /** Marks drawn with a gradient, such as Gemini's. */
  gradient?: [string, string];
};

const DEFAULT = -1;

/** Link to the skills with a stack of agents. The text follows the agent you point at or focus. */
export function AgentPill({ agents }: { agents: PillAgent[] }) {
  const [active, setActive] = useState(DEFAULT);

  // Every text shares one grid cell, so the pill is as wide as the longest and never moves.
  const line = (index: number) =>
    cn(
      "col-start-1 row-start-1 min-w-0 transition-[opacity,translate,filter] duration-300 ease-out",
      index !== active && "opacity-0 blur-[2px]",
      index < active && "-translate-y-3",
      index > active && "translate-y-3",
    );

  return (
    <div className="relative inline-flex h-11 max-w-full items-center gap-3 rounded-full border border-line bg-surface-1 pr-1.5 pl-4 transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-surface-2 sm:h-12 sm:gap-5 sm:pl-5">
      <Link href="/skills" className="group grid min-w-0 flex-1 rounded-sm active:opacity-80">
        <span className={line(DEFAULT)}>
          <span className="block truncate text-[13px] leading-[18px] font-medium text-fg-strong">Design skills</span>
          <span className="flex items-center gap-1.5 text-xs leading-4 text-fg-muted transition-colors duration-200 group-hover:text-fg">
            <span className="truncate">For your AI agent</span>
            <ArrowRight
              aria-hidden
              strokeWidth={1.75}
              className="hidden size-3 shrink-0 transition-[translate] duration-200 ease-out group-hover:translate-x-0.5 sm:block"
            />
          </span>
        </span>
        {agents.map((agent, index) => (
          <span key={agent.name} aria-hidden className={line(index)}>
            <span className="block truncate text-[13px] leading-[18px] font-medium text-fg-strong">{agent.name}</span>
            <span className="block truncate text-xs leading-4 text-fg-muted">{agent.note}</span>
          </span>
        ))}
      </Link>

      <ul aria-label="Supported agents" onPointerLeave={() => setActive(DEFAULT)} className="flex shrink-0">
        {agents.map((agent, index) => {
          const gradientId = `agent-gradient-${index}`;
          return (
            <li
              key={agent.name}
              style={{ "--i": index } as CSSProperties}
              className={cn(
                "agent-slot relative w-[22px] last:w-7 sm:w-6 sm:last:w-8",
                index === active && "z-10",
                // The last one leaves room for the text on small screens.
                index === agents.length - 1 && "max-sm:hidden",
                index === agents.length - 2 && "max-sm:w-7",
              )}
            >
              {/* Only the visible part reacts. It stays still while the icon moves. */}
              <Link
                href={agent.href}
                aria-label={`${agent.name}: ${agent.note}`}
                onPointerEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onBlur={() => setActive(DEFAULT)}
                className="group block h-7 outline-none sm:h-8"
              >
                <span
                  style={{ background: agent.background, color: agent.foreground }}
                  className={cn(
                    "pointer-events-none absolute top-0 left-0 flex size-7 items-center justify-center rounded-full ring-1 ring-line transition-[translate,scale] duration-300 ease-out group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-brand group-active:scale-105 sm:size-8",
                    index === active && "-translate-y-0.5 scale-110",
                  )}
                >
                  {!agent.gradient ? (
                    <BrandMark name={agent.name} className="size-3.5 sm:size-4" />
                  ) : (
                    <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 sm:size-4">
                      {agent.gradient ? (
                        <defs>
                          <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor={agent.gradient[0]} />
                            <stop offset="100%" stopColor={agent.gradient[1]} />
                          </linearGradient>
                        </defs>
                      ) : null}
                      <path d={agent.path} fill={agent.gradient ? `url(#${gradientId})` : "currentColor"} />
                    </svg>
                  )}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
