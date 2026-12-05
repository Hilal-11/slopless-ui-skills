"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type PillAgent = {
  name: string;
  href: string;
  /** Two or three words: how this agent takes a skill. */
  note: string;
  path: string;
  /** Brand color, shown while the icon is active. Without one the icon inverts. */
  color?: string;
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
    <div className="announce relative inline-flex h-13 max-w-full items-center gap-3 rounded-full border border-line bg-surface-1/70 pr-2 pl-5 backdrop-blur-md transition-[border-color,background-color] duration-200 hover:border-line-strong hover:bg-surface-2 sm:h-15 sm:gap-6 sm:pl-6">
      <Link
        href="/skills"
        className="group grid min-w-0 flex-1 rounded-sm py-1 active:opacity-80"
      >
        <span className={line(DEFAULT)}>
          <span className="block truncate text-sm leading-5 font-medium text-fg-strong">
            Design skills
          </span>
          <span className="flex items-center gap-1.5 text-[13px] leading-[18px] text-fg-muted transition-colors duration-200 group-hover:text-fg">
            <span className="truncate">For your AI agent</span>
            <ArrowRight
              aria-hidden
              strokeWidth={1.75}
              className="hidden size-3.5 shrink-0 transition-[translate] duration-200 ease-out group-hover:translate-x-0.5 sm:block"
            />
          </span>
        </span>
        {agents.map((agent, index) => (
          <span key={agent.name} aria-hidden className={line(index)}>
            <span className="block truncate text-sm leading-5 font-medium text-fg-strong">
              {agent.name}
            </span>
            <span className="block truncate text-[13px] leading-[18px] text-fg-muted">
              {agent.note}
            </span>
          </span>
        ))}
      </Link>

      <ul
        aria-label="Supported agents"
        onPointerLeave={() => setActive(DEFAULT)}
        className="flex shrink-0"
      >
        {agents.map((agent, index) => (
          <li
            key={agent.name}
            style={{ "--i": index } as CSSProperties}
            className={cn(
              "agent-slot relative w-6 last:w-11",
              index === active && "z-10",
              // The last one leaves room for the text on small screens.
              index === agents.length - 1 && "max-sm:hidden",
              index === agents.length - 2 && "max-sm:w-9",
            )}
          >
            {/* Only the visible half reacts. It stays still while the icon moves. */}
            <Link
              href={agent.href}
              aria-label={`${agent.name}: ${agent.note}`}
              onPointerEnter={() => setActive(index)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(DEFAULT)}
              className="group block h-9 outline-none sm:h-11"
            >
              <span
                style={{ "--agent": agent.color } as CSSProperties}
                className={cn(
                  "pointer-events-none absolute top-0 left-0 flex size-9 items-center justify-center rounded-full ring-2 ring-(--slot-ring) inset-ring transition-[translate,scale,color,background-color] duration-300 ease-out group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-brand group-active:scale-105 sm:size-11",
                  index !== active && "bg-(--slot) text-fg inset-ring-line",
                  index === active && "-translate-y-0.5 scale-110 inset-ring-transparent",
                  index === active &&
                    (agent.color ? "bg-(--agent) text-white" : "bg-fg-strong text-canvas"),
                )}
              >
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="size-[18px] sm:size-[22px]"
                >
                  <path d={agent.path} />
                </svg>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
