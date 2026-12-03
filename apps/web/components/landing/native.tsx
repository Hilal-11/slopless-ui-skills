"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Code } from "@/components/ui/code";
import { CopyButton } from "@/components/ui/copy-button";

const stacks = [
  {
    id: "react",
    label: "React",
    code: `export function SaveButton({ pending, ...props }) {
  return (
    <button
      disabled={pending}
      aria-busy={pending}
      className="h-11 rounded-full bg-primary px-5
        text-primary-foreground focus-visible:outline-2
        focus-visible:outline-offset-2 disabled:opacity-40"
      {...props}
    >
      {pending ? <Spinner /> : "Save changes"}
    </button>
  );
}`,
  },
  {
    id: "react-native",
    label: "React Native",
    code: `export function SaveButton({ pending, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={pending}
      accessibilityRole="button"
      accessibilityState={{ busy: pending, disabled: pending }}
      style={({ pressed }) => [
        styles.button, // minHeight: 48
        pressed && { opacity: 0.7 },
      ]}
    >
      {pending ? <ActivityIndicator /> : <Label>Save changes</Label>}
    </Pressable>
  );
}`,
  },
  {
    id: "flutter",
    label: "Flutter",
    code: `class SaveButton extends StatelessWidget {
  const SaveButton({super.key, required this.pending, this.onSave});

  final bool pending;
  final VoidCallback? onSave;

  @override
  Widget build(BuildContext context) {
    return FilledButton(
      style: FilledButton.styleFrom(minimumSize: const Size(0, 48)),
      onPressed: pending ? null : onSave,
      child: pending ? const Spinner() : const Text('Save changes'),
    );
  }
}`,
  },
  {
    id: "swiftui",
    label: "SwiftUI",
    code: `struct SaveButton: View {
    let pending: Bool
    let save: () -> Void

    var body: some View {
        Button(action: save) {
            if pending { ProgressView() } else { Text("Save changes") }
        }
        .buttonStyle(.borderedProminent)
        .controlSize(.large)
        .frame(minHeight: 44)
        .disabled(pending)
    }
}`,
  },
  {
    id: "compose",
    label: "Compose",
    code: `@Composable
fun SaveButton(pending: Boolean, onSave: () -> Unit) {
    Button(
        onClick = onSave,
        enabled = !pending,
        modifier = Modifier.heightIn(min = 48.dp),
    ) {
        if (pending) {
            CircularProgressIndicator(Modifier.size(20.dp))
        } else {
            Text("Save changes")
        }
    }
}`,
  },
];

export function Native() {
  return (
    <section className="border-t border-line-subtle">
      <div className="container-page section-y grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <h2 className="type-h1 text-fg-strong">
            One rule. <span className="text-fg-subtle">Native on every platform.</span>
          </h2>
          <p className="type-lead mt-6 max-w-[46ch] text-fg-muted">
            The same decision, written the way each framework expects. iOS follows Apple’s
            guidelines and Android follows Material, so nothing feels ported.
          </p>
          <dl className="mt-10 border-t border-line-subtle text-sm">
            {[
              ["Minimum target", "44 pt iOS, 48 dp Android"],
              ["While saving", "Disabled, with progress"],
              ["Label", "Says what happens next"],
            ].map(([term, value]) => (
              <div
                key={term}
                className="flex flex-wrap justify-between gap-x-6 gap-y-1 border-b border-line-subtle py-4"
              >
                <dt className="text-fg-muted">{term}</dt>
                <dd className="font-medium text-fg">{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Tabs.Root
          defaultValue="react"
          className="min-w-0 self-start overflow-hidden rounded-lg border border-line bg-surface-2 lg:col-span-7"
        >
          <Tabs.List
            aria-label="Framework"
            className="flex gap-1 overflow-x-auto border-b border-line-subtle p-2"
          >
            {stacks.map((stack) => (
              <Tabs.Tab
                key={stack.id}
                value={stack.id}
                className="h-9 shrink-0 rounded-md px-3 text-sm font-medium text-fg-muted -outline-offset-2 transition-colors duration-[120ms] hover:text-fg active:opacity-80 aria-selected:bg-surface-4 aria-selected:text-fg"
              >
                {stack.label}
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {stacks.map((stack) => (
            <Tabs.Panel
              key={stack.id}
              value={stack.id}
              className="relative -outline-offset-2 lg:min-h-[400px]"
            >
              <Code code={stack.code} />
              <CopyButton value={stack.code} className="absolute top-3 right-3 bg-surface-2" />
            </Tabs.Panel>
          ))}
        </Tabs.Root>
      </div>
    </section>
  );
}
