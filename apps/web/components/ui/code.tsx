import { cn } from "@/lib/utils";

const TOKEN =
  /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*')|\b(import|from|export|function|return|const|let|var|val|fun|struct|some|final|class|if|else|true|false|null|@\w+)\b/g;

/** Minimal highlighter: comments, strings and keywords only, by design. */
function highlight(line: string) {
  const out: React.ReactNode[] = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    const at = m.index;
    if (at > last) out.push(line.slice(last, at));
    out.push(
      <span
        key={at}
        className={m[1] ? "text-fg-subtle" : m[2] ? "text-success" : "font-medium text-fg-strong"}
      >
        {m[0]}
      </span>,
    );
    last = at + m[0].length;
  }
  out.push(line.slice(last));
  return out;
}

export function Code({ code, className }: { code: string; className?: string }) {
  return (
    <pre
      tabIndex={0}
      className={cn("overflow-x-auto p-5 font-mono text-[13px] leading-[1.7] text-fg-muted", className)}
    >
      <code>
        {code.split("\n").map((line, i) => (
          <span key={i} className="block min-h-[1.7em]">
            {highlight(line)}
          </span>
        ))}
      </code>
    </pre>
  );
}

export function Diff({ removed, added }: { removed: string; added: string }) {
  const rows = [
    ...removed.split("\n").map((text) => ({ text, sign: "-" as const })),
    ...added.split("\n").map((text) => ({ text, sign: "+" as const })),
  ];
  return (
    <pre tabIndex={0} className="overflow-x-auto py-5 font-mono text-[13px] leading-[1.9] md:text-sm md:leading-[1.9]">
      <code className="block w-max min-w-full">
        {rows.map((row, i) => (
          <span
            key={i}
            className={cn(
              "flex min-h-[1.9em] px-5 md:px-8",
              row.sign === "-" ? "bg-danger-soft text-fg-muted" : "bg-success-soft text-fg",
            )}
          >
            <span
              className={cn(
                "w-6 shrink-0 select-none",
                row.sign === "-" ? "text-danger" : "text-success",
              )}
            >
              {row.sign}
            </span>
            {row.text}
          </span>
        ))}
      </code>
    </pre>
  );
}
