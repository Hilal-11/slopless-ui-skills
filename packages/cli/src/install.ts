import { randomUUID } from "node:crypto";
import { access, mkdir, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { MAX_FILE_BYTES, MAX_SKILL_BYTES, MAX_SKILL_FILES, SKILLS_DIR, TEMP_PREFIX } from "./constants";
import { CliError } from "./errors";
import type { RegistryFile, RegistrySkill } from "./registry";

export const skillsDirFor = (cwd: string) => path.join(cwd, SKILLS_DIR);
export const skillDirFor = (cwd: string, name: string) => path.join(skillsDirFor(cwd), name);

async function exists(target: string): Promise<boolean> {
  try {
    await access(target);
    return true;
  } catch {
    return false;
  }
}

/** Creates `.claude/skills` if needed. Returns true when it had to be created. Never touches existing files. */
export async function ensureSkillsDir(cwd: string): Promise<boolean> {
  const dir = skillsDirFor(cwd);
  if (await exists(dir)) {
    const info = await stat(dir);
    if (!info.isDirectory()) {
      throw new CliError(`${SKILLS_DIR} exists but is a file, not a folder.`, "Rename or remove it, then try again.");
    }
    return false;
  }
  await mkdir(dir, { recursive: true });
  return true;
}

export const isSkillInstalled = (cwd: string, name: string) => exists(skillDirFor(cwd, name));

/**
 * Resolves a registry file path inside `root`, or throws. Rejects absolute paths, drive letters,
 * `..` segments and anything else that would write outside the skill folder.
 */
export function safeFilePath(root: string, relativePath: string): string {
  const unsafe = new CliError(`The registry sent an unsafe file path: "${relativePath}". Nothing was installed.`);
  if (relativePath.length === 0 || relativePath.length > 260 || relativePath.includes("\0")) throw unsafe;
  const normalized = relativePath.replace(/\\/g, "/");
  if (normalized.startsWith("/") || /^[a-zA-Z]:/.test(normalized)) throw unsafe;
  const segments = normalized.split("/");
  if (segments.some((segment) => segment === "" || segment === "." || segment === "..")) throw unsafe;
  const resolved = path.resolve(root, ...segments);
  const relative = path.relative(root, resolved);
  if (relative.startsWith("..") || path.isAbsolute(relative)) throw unsafe;
  return resolved;
}

function decode(file: RegistryFile): Buffer {
  return Buffer.from(file.content, file.encoding === "base64" ? "base64" : "utf8");
}

/**
 * Writes a skill to `.claude/skills/<name>/`. Files go to a temporary folder first and are moved into
 * place only when every file was written, so a failure never leaves half a skill behind.
 * With `replace`, an existing copy is swapped out and restored if the swap fails.
 */
export async function writeSkill(cwd: string, skill: RegistrySkill, { replace }: { replace: boolean }): Promise<number> {
  if (skill.files.length > MAX_SKILL_FILES) {
    throw new CliError(`"${skill.name}" has more files than the CLI allows (${MAX_SKILL_FILES}). Nothing was installed.`);
  }
  const buffers = skill.files.map(decode);
  const total = buffers.reduce((sum, buffer) => sum + buffer.length, 0);
  if (total > MAX_SKILL_BYTES || buffers.some((buffer) => buffer.length > MAX_FILE_BYTES)) {
    throw new CliError(`"${skill.name}" is larger than the CLI allows. Nothing was installed.`);
  }

  const skillsDir = skillsDirFor(cwd);
  const target = skillDirFor(cwd, skill.name);
  const alreadyThere = await exists(target);
  if (alreadyThere && !replace) {
    throw new CliError(`"${skill.name}" is already installed.`, "Run the command again with --overwrite to replace it.");
  }

  const staging = path.join(skillsDir, `${TEMP_PREFIX}${skill.name}-${randomUUID()}`);
  const backup = path.join(skillsDir, `${TEMP_PREFIX}${skill.name}-old-${randomUUID()}`);
  // Validate every path before writing anything.
  const targets = skill.files.map((file) => safeFilePath(staging, file.path));

  await mkdir(staging, { recursive: true });
  try {
    for (const [index, filePath] of targets.entries()) {
      await mkdir(path.dirname(filePath), { recursive: true });
      // "wx" fails on a duplicate path instead of silently overwriting it.
      await writeFile(filePath, buffers[index]!, { flag: "wx" });
    }
    if (alreadyThere) await rename(target, backup);
    try {
      await rename(staging, target);
    } catch (error) {
      if (alreadyThere) await rename(backup, target);
      throw error;
    }
    if (alreadyThere) await rm(backup, { recursive: true, force: true });
  } catch (error) {
    await rm(staging, { recursive: true, force: true });
    if (error instanceof CliError) throw error;
    const reason = error instanceof Error ? error.message : String(error);
    throw new CliError(`Could not write "${skill.name}" to ${path.join(SKILLS_DIR, skill.name)}: ${reason}`);
  }
  return skill.files.length;
}
