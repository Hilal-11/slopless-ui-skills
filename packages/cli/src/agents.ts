import { access } from "node:fs/promises";
import path from "node:path";

export interface Agent {
  id: string;
  name: string;
  /** Files or folders whose presence suggests the project uses this agent. */
  markers: string[];
  /** Whether `add` can install skills for it today. */
  supported: boolean;
}

export const agents: Agent[] = [
  { id: "claude-code", name: "Claude Code", markers: [".claude", "CLAUDE.md"], supported: true },
  { id: "cursor", name: "Cursor", markers: [".cursor", ".cursorrules"], supported: false },
  { id: "copilot", name: "GitHub Copilot", markers: [".github/copilot-instructions.md", ".github/instructions"], supported: false },
  { id: "windsurf", name: "Windsurf", markers: [".windsurf", ".windsurfrules"], supported: false },
  { id: "codex", name: "Codex", markers: ["AGENTS.md"], supported: false },
  { id: "gemini-cli", name: "Gemini CLI", markers: ["GEMINI.md"], supported: false },
  { id: "cline", name: "Cline", markers: [".clinerules"], supported: false },
];

async function exists(target: string): Promise<boolean> {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

/** Agents with at least one marker in the project folder. */
export async function detectAgents(cwd: string): Promise<Agent[]> {
  const found: Agent[] = [];
  for (const agent of agents) {
    const hits = await Promise.all(agent.markers.map((marker) => exists(path.join(cwd, marker))));
    if (hits.some(Boolean)) found.push(agent);
  }
  return found;
}
