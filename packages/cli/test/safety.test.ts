import { readdir } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { safeFilePath } from "../src/install";
import { addSkills } from "../src/operations";
import { fakeRegistry, skill, tempProject } from "./helpers";

describe("file path safety", () => {
  const root = path.resolve("/project/.claude/skills/x");

  it.each(["SKILL.md", "references/tokens.md", "examples/a/b.tsx", "refs\\windows.md"])("allows %s", (file) => {
    expect(safeFilePath(root, file).startsWith(root)).toBe(true);
  });

  it.each(["../escape.md", "a/../../escape.md", "/etc/passwd", "C:\\Windows\\x", "c:/x", "", "a//b", "./a", "a\0b"])(
    "rejects %s",
    (file) => {
      expect(() => safeFilePath(root, file)).toThrow("unsafe file path");
    },
  );

  it("installs nothing when one file path is unsafe", async () => {
    const cwd = await tempProject();
    const { registry } = fakeRegistry([
      skill("bad", { files: [{ path: "SKILL.md", content: "ok" }, { path: "../../outside.md", content: "x" }] }),
    ]);
    await expect(addSkills({ cwd, registry, names: ["bad"] })).rejects.toThrow("unsafe file path");
    expect(await readdir(path.join(cwd, ".claude", "skills"))).toEqual([]);
    expect(await readdir(cwd)).toEqual([".claude"]);
  });
});
