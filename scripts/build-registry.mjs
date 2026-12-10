#!/usr/bin/env node
// Builds the static skill registry that the `sloplessui` CLI installs from.
//
//   node scripts/build-registry.mjs           write apps/web/public/registry
//   node scripts/build-registry.mjs --check   fail if the committed registry is out of date
//
// Source of truth: every folder in .claude/skills/<name>/ that has a SKILL.md.
// Output (served by the website at /registry):
//   index.json             { version: 1, skills: [{ name, version, description, dependencies }] }
//   skills/<name>.json     the same fields plus files: [{ path, content, encoding? }]

import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SOURCE = path.join(root, ".claude", "skills");
const OUTPUT = path.join(root, "apps", "web", "public", "registry");
/** Folders and files that are for maintaining a skill, not for using it. */
const EXCLUDE = new Set(["evals", ".DS_Store", "Thumbs.db"]);
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const fail = (message) => {
  console.error(`registry: ${message}`);
  process.exit(1);
};

/** Reads `key: value` from the top-level of a small YAML or front-matter block. */
function field(text, key) {
  const match = text.match(new RegExp(`^${key}:[ \\t]*(.*)$`, "m"));
  return match ? match[1].trim().replace(/^["']|["']$/g, "") : undefined;
}

/** Reads `dependsOn: [a, b]` or a `dependsOn:` block list from skill.yaml. */
function dependencies(yaml) {
  const inline = yaml.match(/^dependsOn:[ \t]*\[(.*)\][ \t]*$/m);
  if (inline) return inline[1].split(",").map((v) => v.trim().replace(/^["']|["']$/g, "")).filter(Boolean);
  const block = yaml.match(/^dependsOn:[ \t]*\n((?:[ \t]+-[^\n]*\n?)+)/m);
  if (block) return block[1].split("\n").map((l) => l.replace(/^[ \t]+-[ \t]*/, "").trim()).filter(Boolean);
  return [];
}

async function listFiles(dir, prefix = "") {
  const out = [];
  const entries = (await readdir(dir, { withFileTypes: true })).sort((a, b) => a.name.localeCompare(b.name));
  for (const entry of entries) {
    if (EXCLUDE.has(entry.name)) continue;
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) out.push(...(await listFiles(path.join(dir, entry.name), rel)));
    else if (entry.isFile()) out.push(rel);
  }
  return out;
}

function encode(buffer) {
  const text = buffer.toString("utf8");
  const isText = !buffer.includes(0) && Buffer.from(text, "utf8").equals(buffer);
  // Line endings are normalised so the registry is identical on Windows and Linux.
  return isText ? { content: text.replace(/\r\n/g, "\n") } : { content: buffer.toString("base64"), encoding: "base64" };
}

async function readSkill(name) {
  const dir = path.join(SOURCE, name);
  if (!NAME.test(name)) fail(`"${name}" is not a valid skill name (lowercase letters, numbers and dashes).`);

  const skillMd = await readFile(path.join(dir, "SKILL.md"), "utf8");
  const frontMatter = skillMd.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1];
  if (!frontMatter) fail(`${name}/SKILL.md has no front matter.`);
  if (field(frontMatter, "name") !== name) fail(`${name}/SKILL.md says name: ${field(frontMatter, "name")}; it must match the folder.`);
  const description = field(frontMatter, "description");
  if (!description) fail(`${name}/SKILL.md has no description.`);

  const yaml = await readFile(path.join(dir, "skill.yaml"), "utf8").catch(() => "");
  const version = field(yaml, "version") ?? "0.0.0";

  const files = [];
  for (const rel of await listFiles(dir)) {
    files.push({ path: rel, ...encode(await readFile(path.join(dir, ...rel.split("/")))) });
  }
  return { name, version, description, dependencies: dependencies(yaml), files };
}

async function build() {
  const names = (await readdir(SOURCE, { withFileTypes: true }))
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  const skills = [];
  for (const name of names) {
    const hasSkill = await readFile(path.join(SOURCE, name, "SKILL.md")).then(() => true, () => false);
    if (hasSkill) skills.push(await readSkill(name));
  }

  const known = new Set(skills.map((skill) => skill.name));
  for (const skill of skills) {
    for (const dep of skill.dependencies) if (!known.has(dep)) fail(`${skill.name} depends on "${dep}", which is not in .claude/skills.`);
  }

  const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
  const outputs = new Map([
    ["index.json", json({ version: 1, skills: skills.map(({ files: _files, ...summary }) => summary) })],
    ...skills.map((skill) => [`skills/${skill.name}.json`, json(skill)]),
  ]);
  return { skills, outputs };
}

const { skills, outputs } = await build();

if (process.argv.includes("--check")) {
  const stale = [];
  for (const [rel, content] of outputs) {
    const current = await readFile(path.join(OUTPUT, rel), "utf8").catch(() => null);
    if (current !== content) stale.push(rel);
  }
  const existing = await readdir(path.join(OUTPUT, "skills")).catch(() => []);
  for (const file of existing) if (!outputs.has(`skills/${file}`)) stale.push(`skills/${file} (no longer a skill)`);
  if (stale.length) fail(`out of date: ${stale.join(", ")}. Run "pnpm registry:build".`);
  console.log(`registry: up to date (${skills.length} skill${skills.length === 1 ? "" : "s"})`);
} else {
  await rm(OUTPUT, { recursive: true, force: true });
  await mkdir(path.join(OUTPUT, "skills"), { recursive: true });
  for (const [rel, content] of outputs) await writeFile(path.join(OUTPUT, rel), content);
  for (const skill of skills) console.log(`registry: ${skill.name}@${skill.version} (${skill.files.length} files)`);
  console.log(`registry: wrote ${path.relative(root, OUTPUT).replace(/\\/g, "/")}`);
}
