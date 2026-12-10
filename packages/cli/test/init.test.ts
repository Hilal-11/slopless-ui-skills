import { mkdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { initProject } from "../src/operations";
import { tempProject } from "./helpers";

describe("init", () => {
  it("creates .claude/skills in an empty project", async () => {
    const cwd = await tempProject();
    const result = await initProject(cwd);
    expect(result.created).toBe(true);
    expect((await stat(path.join(cwd, ".claude", "skills"))).isDirectory()).toBe(true);
  });

  it("is safe to run twice", async () => {
    const cwd = await tempProject();
    await initProject(cwd);
    const second = await initProject(cwd);
    expect(second.created).toBe(false);
  });

  it("never touches existing files", async () => {
    const cwd = await tempProject();
    const own = path.join(cwd, ".claude", "skills", "my-skill", "SKILL.md");
    await mkdir(path.dirname(own), { recursive: true });
    await writeFile(own, "mine");
    await writeFile(path.join(cwd, "CLAUDE.md"), "project notes");

    await initProject(cwd);

    expect(await readFile(own, "utf8")).toBe("mine");
    expect(await readFile(path.join(cwd, "CLAUDE.md"), "utf8")).toBe("project notes");
  });

  it("detects agents from their config files", async () => {
    const cwd = await tempProject();
    await mkdir(path.join(cwd, ".cursor"));
    await writeFile(path.join(cwd, "AGENTS.md"), "");
    const { agents } = await initProject(cwd);
    expect(agents.map((agent) => agent.id)).toEqual(["cursor", "codex"]);
  });

  it("fails clearly when .claude/skills is a file", async () => {
    const cwd = await tempProject();
    await mkdir(path.join(cwd, ".claude"));
    await writeFile(path.join(cwd, ".claude", "skills"), "");
    await expect(initProject(cwd)).rejects.toThrow("is a file, not a folder");
  });
});
