"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Diff } from "@/components/ui/code";
import { Window } from "@/components/ui/window";

const rules = [
  {
    id: "gradients",
    title: "Decorative gradients",
    note: "Color carries meaning: one accent, plus status.",
    file: "hero.tsx",
    rule: "Use exactly one brand accent. Never use a gradient to decorate text or buttons.",
    removed: `<h1 className="bg-gradient-to-r\n  from-purple-500 to-pink-500\n  bg-clip-text text-transparent">`,
    added: `<h1 className="type-display\n  text-foreground">`,
  },
  {
    id: "spacing",
    title: "Random spacing",
    note: "Every gap comes from the project’s scale.",
    file: "settings.tsx",
    rule: "Keep every margin, gap and padding on the 4px scale. No one-off values.",
    removed: `<section className="p-[18px] mt-7">\n  <div className="mb-[13px] px-3">`,
    added: `<section className="mt-8 p-6">\n  <div className="mb-3">`,
  },
  {
    id: "states",
    title: "Missing states",
    note: "Focus, loading and disabled ship with the button.",
    file: "save-button.tsx",
    rule: "Every control needs hover, active, focus-visible, disabled and loading states.",
    removed: `<button onClick={save}\n  className="bg-indigo-600">\n  Save\n</button>`,
    added: `<Button onClick={save}\n  loading={pending}\n  disabled={!dirty}>\n  Save changes\n</Button>`,
  },
  {
    id: "icons",
    title: "Emoji as icons",
    note: "One outline set, one stroke width.",
    file: "features.tsx",
    rule: "Use a single outline icon set at 16 to 20px. Never use emoji as icons.",
    removed: `<span className="text-4xl">🚀</span>`,
    added: `<Rocket size={20} strokeWidth={1.5}\n  className="text-muted" aria-hidden />`,
  },
  {
    id: "copy",
    title: "Filler copy",
    note: "Say what the product does, in words you can prove.",
    file: "page.tsx",
    rule: "Write short, concrete copy. Use real numbers or none at all.",
    removed: `<p>Unlock the power of seamless,\n  next-generation email.</p>`,
    added: `<p>Send email with one API call.</p>`,
  },
];

export function Rules() {
  return (
    <section className="container-page section-y">
      <h2 className="type-h1 max-w-4xl text-fg-strong">
        Generic UI has patterns. <br className="hidden md:block" />
        <span className="text-fg-subtle">So we wrote a rule for each one.</span>
      </h2>

      <Tabs.Root
        defaultValue={rules[0].id}
        orientation="vertical"
        className="mt-12 grid gap-8 lg:mt-16 lg:grid-cols-12 lg:gap-12"
      >
        <Tabs.List className="flex flex-col lg:col-span-5" aria-label="Design rules">
          {rules.map((rule) => (
            <Tabs.Tab
              key={rule.id}
              value={rule.id}
              className="group relative border-b border-line-subtle py-5 pl-5 text-left -outline-offset-2 first:border-t active:opacity-80"
            >
              <span
                aria-hidden
                className="absolute -inset-y-px left-0 w-0.5 bg-brand opacity-0 transition-opacity duration-200 group-aria-selected:opacity-100"
              />
              <span className="type-title block text-fg-muted transition-colors duration-200 group-hover:text-fg group-aria-selected:text-fg-strong">
                {rule.title}
              </span>
              <span className="mt-1 block text-sm leading-6 text-fg-muted">{rule.note}</span>
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <div className="min-w-0 lg:col-span-7">
          {rules.map((rule) => (
            <Tabs.Panel key={rule.id} value={rule.id} className="h-full rounded-lg">
              <Window title={rule.file} className="flex h-full flex-col">
                <Diff removed={rule.removed} added={rule.added} />
                <div className="mt-auto border-t border-line-subtle p-5 md:p-8">
                  <p className="type-eyebrow text-brand">Rule</p>
                  <p className="type-h3 mt-3 max-w-[40ch] text-fg-strong">{rule.rule}</p>
                </div>
              </Window>
            </Tabs.Panel>
          ))}
        </div>
      </Tabs.Root>
    </section>
  );
}
