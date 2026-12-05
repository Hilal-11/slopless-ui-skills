"use client";

import { useEffect, useRef, useState } from "react";
import { Tabs } from "@base-ui/react/tabs";
import {
  AppWindow,
  LayoutGrid,
  PanelsTopLeft,
  Pause,
  Play,
  RectangleVertical,
  SquareTerminal,
} from "lucide-react";
import { AgentScreen } from "@/components/landing/agent-screen";
import { groups, ImageStack } from "@/components/landing/showcase-images";
import { Compare } from "@/components/ui/compare";

const tabs: {
  id: string;
  label: string;
  icon: typeof AppWindow;
  /** Pictures to compare. The agent session has none. */
  group?: keyof typeof groups;
}[] = [
  { id: "landing", label: "Landing pages", icon: AppWindow, group: "landing" },
  { id: "bento", label: "Bento grids", icon: LayoutGrid, group: "bento" },
  { id: "product", label: "Product screens", icon: PanelsTopLeft, group: "product" },
  { id: "hero", label: "Hero sections", icon: RectangleVertical, group: "hero" },
  { id: "agent", label: "Agent session", icon: SquareTerminal },
];

export function Showcase() {
  const [active, setActive] = useState(tabs[0].id);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const current = tabs.find((tab) => tab.id === active) ?? tabs[0];

  useEffect(() => {
    if (!stage.current) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.2,
    });
    observer.observe(stage.current);
    return () => observer.disconnect();
  }, []);

  // Phones: keep the active tab in view without moving the page.
  useEffect(() => {
    const tab = list.current?.querySelector<HTMLElement>(`[data-tab="${active}"]`);
    if (!list.current || !tab) return;
    list.current.scrollTo({
      left: tab.offsetLeft - (list.current.clientWidth - tab.offsetWidth) / 2,
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }, [active]);

  function next() {
    const index = tabs.findIndex((tab) => tab.id === active);
    setActive(tabs[(index + 1) % tabs.length].id);
  }

  return (
    <Tabs.Root
      value={active}
      onValueChange={(value) => {
        setActive(value as string);
        setPlaying(false);
      }}
    >
      <div className="border-y border-line-subtle">
        <div className="mx-auto max-w-(--page-width) md:px-8">
          <Tabs.List
            ref={list}
            aria-label="Examples"
            className="relative flex overflow-x-auto [scrollbar-width:none] md:border-x md:border-line-subtle"
          >
            {tabs.map(({ id, label, icon: Icon }) => (
              <Tabs.Tab
                key={id}
                value={id}
                data-tab={id}
                className="relative flex h-14 shrink-0 cursor-pointer items-center justify-center gap-2.5 border-l border-line-subtle px-6 text-sm font-medium whitespace-nowrap text-fg-muted transition-colors duration-200 first:border-l-0 hover:text-fg focus-visible:-outline-offset-2 active:opacity-80 data-active:bg-fg/6 data-active:text-fg-strong md:flex-1 md:px-3"
              >
                <Icon aria-hidden strokeWidth={1.5} className="size-4 md:max-lg:hidden" />
                {label}
                {active === id ? (
                  <span
                    key={String(playing)}
                    aria-hidden
                    data-playing={playing || undefined}
                    className="tab-ray"
                  >
                    <span
                      onAnimationEnd={next}
                      style={{ animationPlayState: held || !visible ? "paused" : "running" }}
                    />
                  </span>
                ) : null}
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </div>
      </div>

      {/* As wide as the tabs. 80% is sharp, the last 20% dissolves into the section below. */}
      <div
        ref={stage}
        className="mx-auto max-w-(--page-width) md:px-8"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHeld(true);
        }}
        onPointerLeave={() => setHeld(false)}
        onPointerDown={(event) => {
          if (!(event.target as Element).closest("button")) setPlaying(false);
        }}
        onFocus={() => setHeld(true)}
        onBlur={() => setHeld(false)}
      >
        <div className="relative mask-b-from-80% mask-b-to-100%">
          <div className="overflow-hidden border-line-subtle bg-surface-2 md:border-x">
            <div className="flex h-12 items-center gap-4 border-b border-line-subtle pr-1.5 pl-5 text-[13px] text-fg-muted">
              <span className="min-w-0 flex-1 truncate">
                {current.group ? "Move across to compare" : "Claude Code with the Devtool Noir skill"}
              </span>
              <span>
                <span className="max-md:hidden">Illustrative example</span>
                <span className="md:hidden">Example</span>
              </span>
              <button
                type="button"
                aria-label={playing ? "Stop changing examples" : "Change examples automatically"}
                onClick={() => setPlaying((value) => !value)}
                className="showcase-toggle inline-flex size-9 shrink-0 items-center justify-center rounded-md text-fg-muted transition-colors duration-[120ms] hover:bg-surface-4 hover:text-fg active:scale-[0.96]"
              >
                {playing ? (
                  <Pause aria-hidden strokeWidth={1.5} className="size-4" />
                ) : (
                  <Play aria-hidden strokeWidth={1.5} className="size-4" />
                )}
              </button>
            </div>
            <div className="relative h-[440px] overflow-hidden md:h-[640px] xl:h-[760px]">
              {tabs.map(({ id, label, group }) => (
                <Tabs.Panel
                  key={id}
                  value={id}
                  keepMounted
                  className="absolute inset-0 transition-[opacity,transform,filter] duration-[450ms] ease-out focus-visible:-outline-offset-4 data-ending-style:scale-[0.99] data-ending-style:opacity-0 data-ending-style:blur-sm data-ending-style:duration-200 data-starting-style:translate-y-4 data-starting-style:opacity-0 data-starting-style:blur-sm motion-reduce:transition-none"
                >
                  {group ? (
                    <Compare
                      label={`${label}: compare before and after`}
                      first={<ImageStack group={group} side="after" />}
                      second={<ImageStack group={group} side="before" />}
                      autoplay={active === id && playing && !held && visible}
                      sparkles={active === id && visible}
                    />
                  ) : (
                    <AgentScreen />
                  )}
                </Tabs.Panel>
              ))}
            </div>
          </div>
          {/* Fog: two blur steps, so the picture softens before it disappears. */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[26%] mask-t-from-40% mask-t-to-100% backdrop-blur-[2px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[18%] mask-t-from-40% mask-t-to-100% backdrop-blur-[8px]"
          />
        </div>
      </div>
    </Tabs.Root>
  );
}
