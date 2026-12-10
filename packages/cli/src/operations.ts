import { detectAgents, type Agent } from "./agents";
import { CliError } from "./errors";
import { ensureSkillsDir, isSkillInstalled, writeSkill } from "./install";
import { isValidSkillName } from "./names";
import type { Registry, RegistrySkill } from "./registry";

export interface InitResult {
  /** True when `.claude/skills` did not exist and was created. */
  created: boolean;
  agents: Agent[];
}

/** Safe to run any number of times: it only creates what is missing. */
export async function initProject(cwd: string): Promise<InitResult> {
  const agents = await detectAgents(cwd);
  const created = await ensureSkillsDir(cwd);
  return { created, agents };
}

/**
 * Checks every requested name against the registry and fetches each skill with its dependencies.
 * Nothing is written until the whole set is known to be installable. Dependencies come first.
 */
export async function planInstall(registry: Registry, names: string[]): Promise<RegistrySkill[]> {
  const requested = [...new Set(names.map((name) => name.trim().toLowerCase()))];
  if (requested.length === 0) {
    throw new CliError("Name at least one skill.", "Example: npx sloplessui add devtool-noir-agent-skill");
  }
  const malformed = requested.filter((name) => !isValidSkillName(name));
  if (malformed.length > 0) {
    throw new CliError(
      `Not a valid skill name: ${malformed.map((name) => `"${name}"`).join(", ")}.`,
      "Skill names use lowercase letters, digits and dashes, e.g. devtool-noir-agent-skill.",
    );
  }

  const index = await registry.getIndex();
  const known = new Set(index.skills.map((skill) => skill.name));
  const unknown = requested.filter((name) => !known.has(name));
  if (unknown.length > 0) {
    const available = index.skills.map((skill) => skill.name).join(", ") || "none yet";
    throw new CliError(
      `Unknown skill: ${unknown.join(", ")}.`,
      `Available skills: ${available}. Run "npx sloplessui list" for details.`,
    );
  }

  const ordered: RegistrySkill[] = [];
  const visiting = new Set<string>();
  const done = new Set<string>();
  async function visit(name: string, requiredBy?: string) {
    if (done.has(name)) return;
    if (visiting.has(name)) throw new CliError(`Skills "${name}" and "${requiredBy}" depend on each other.`);
    if (!known.has(name)) {
      throw new CliError(`"${requiredBy}" needs "${name}", which is not in the registry.`, "Try again later.");
    }
    visiting.add(name);
    const skill = await registry.getSkill(name);
    for (const dependency of skill.dependencies) await visit(dependency, name);
    visiting.delete(name);
    done.add(name);
    ordered.push(skill);
  }
  for (const name of requested) await visit(name);
  return ordered;
}

export type InstallStatus = "installed" | "replaced" | "skipped";

export interface InstallResult {
  name: string;
  version: string;
  status: InstallStatus;
  files: number;
}

export interface AddOptions {
  cwd: string;
  registry: Registry;
  names: string[];
  /** Replace installed skills without asking. */
  overwrite?: boolean;
  /** Asked for each skill that is already installed, unless `overwrite` is set. */
  confirmReplace?: (skill: RegistrySkill) => Promise<boolean>;
  /** Called after each skill is handled, for progress output. */
  onResult?: (result: InstallResult) => void;
}

export async function addSkills({ cwd, registry, names, overwrite = false, confirmReplace, onResult }: AddOptions) {
  const plan = await planInstall(registry, names);
  await ensureSkillsDir(cwd);
  const results: InstallResult[] = [];
  for (const skill of plan) {
    const installed = await isSkillInstalled(cwd, skill.name);
    let status: InstallStatus = installed ? "replaced" : "installed";
    if (installed && !overwrite) {
      const replace = confirmReplace ? await confirmReplace(skill) : false;
      if (!replace) status = "skipped";
    }
    const files = status === "skipped" ? 0 : await writeSkill(cwd, skill, { replace: installed });
    const result = { name: skill.name, version: skill.version, status, files };
    results.push(result);
    onResult?.(result);
  }
  return results;
}
