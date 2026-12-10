import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach } from "vitest";
import { createRegistry, type FetchLike, type RegistrySkill } from "../src/registry";

const dirs: string[] = [];

/** A fresh, empty project folder that is removed after the test. */
export async function tempProject(): Promise<string> {
  const dir = await mkdtemp(path.join(tmpdir(), "sloplessui-test-"));
  dirs.push(dir);
  return dir;
}

afterEach(async () => {
  await Promise.all(dirs.splice(0).map((dir) => rm(dir, { recursive: true, force: true })));
});

export function skill(name: string, overrides: Partial<RegistrySkill> = {}): RegistrySkill {
  return {
    name,
    version: "1.0.0",
    description: `The ${name} skill.`,
    dependencies: [],
    files: [
      { path: "SKILL.md", content: `---\nname: ${name}\n---\n# ${name}\n` },
      { path: "references/tokens.md", content: "# Tokens\n" },
    ],
    ...overrides,
  };
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

/** A registry served from memory. Every request URL is recorded in `requests`. */
export function fakeRegistry(skills: RegistrySkill[], { skillsOverride }: { skillsOverride?: Record<string, unknown> } = {}) {
  const requests: string[] = [];
  const fetch: FetchLike = async (url) => {
    requests.push(url);
    if (url.endsWith("/index.json")) {
      return json({
        version: 1,
        skills: skills.map(({ files: _files, ...summary }) => summary),
      });
    }
    const match = url.match(/\/skills\/([^/]+)\.json$/);
    const name = match?.[1];
    if (name && skillsOverride && name in skillsOverride) return json(skillsOverride[name]);
    const found = skills.find((entry) => entry.name === name);
    return found ? json(found) : new Response("Not found", { status: 404 });
  };
  return { registry: createRegistry({ baseUrl: "https://registry.test/registry", fetch }), requests };
}
