import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { skillHref, skills } from "@/lib/skills";

/** Every skill, for the docs Skills overview. Reads the same list as /skills. */
export function SkillList() {
  return (
    <ul className="not-prose my-6 border-t border-line-subtle">
      {skills.map((skill) => (
        <li key={skill.id}>
          <Link
            href={skillHref(skill)}
            className="group flex items-start justify-between gap-4 border-b border-line-subtle py-4 transition-colors"
          >
            <span className="min-w-0">
              <span className="block text-[15px] font-medium text-fg transition-colors group-hover:text-fg-strong">
                {skill.name}
              </span>
              <span className="mt-0.5 block font-mono text-xs text-fg-subtle">{skill.id}</span>
              <span className="mt-1.5 block text-sm leading-[1.6] text-fg-muted">{skill.description}</span>
            </span>
            <Badge tone={skill.status === "available" ? "success" : "neutral"} className="mt-0.5">
              {skill.status === "available" ? "Available" : "Coming soon"}
            </Badge>
          </Link>
        </li>
      ))}
    </ul>
  );
}
