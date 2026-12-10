import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { CliError } from "../src/errors";
import { addSkills } from "../src/operations";
import { fakeRegistry, skill, tempProject } from "./helpers";

const skillsDir = (cwd: string) => path.join(cwd, ".claude", "skills");

describe("add", () => {
  it("installs a skill and creates .claude/skills when it is missing", async () => {
    const cwd = await tempProject();
    const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")]);

    const results = await addSkills({ cwd, registry, names: ["devtool-noir-agent-skill"] });

    expect(results).toEqual([{ name: "devtool-noir-agent-skill", version: "1.0.0", status: "installed", files: 2 }]);
    const dir = path.join(skillsDir(cwd), "devtool-noir-agent-skill");
    expect(await readFile(path.join(dir, "SKILL.md"), "utf8")).toContain("name: devtool-noir-agent-skill");
    expect(await readFile(path.join(dir, "references", "tokens.md"), "utf8")).toBe("# Tokens\n");
  });

  it("installs several skills in one command", async () => {
    const cwd = await tempProject();
    const { registry } = fakeRegistry([skill("one"), skill("two")]);
    const results = await addSkills({ cwd, registry, names: ["one", "two"] });
    expect(results.map((result) => result.name)).toEqual(["one", "two"]);
    expect((await readdir(skillsDir(cwd))).sort()).toEqual(["one", "two"]);
  });

  it("installs dependencies first", async () => {
    const cwd = await tempProject();
    const { registry } = fakeRegistry([skill("base"), skill("theme", { dependencies: ["base"] })]);
    const results = await addSkills({ cwd, registry, names: ["theme"] });
    expect(results.map((result) => result.name)).toEqual(["base", "theme"]);
  });

  it("decodes base64 files", async () => {
    const cwd = await tempProject();
    const bytes = Buffer.from([0, 1, 2, 255]);
    const { registry } = fakeRegistry([
      skill("icons", { files: [{ path: "SKILL.md", content: "# icons" }, { path: "logo.png", content: bytes.toString("base64"), encoding: "base64" }] }),
    ]);
    await addSkills({ cwd, registry, names: ["icons"] });
    expect(await readFile(path.join(skillsDir(cwd), "icons", "logo.png"))).toEqual(bytes);
  });

  describe("when the skill is already installed", () => {
    async function withExisting() {
      const cwd = await tempProject();
      const dir = path.join(skillsDir(cwd), "devtool-noir-agent-skill");
      await mkdir(dir, { recursive: true });
      await writeFile(path.join(dir, "SKILL.md"), "my edited copy");
      await writeFile(path.join(dir, "notes.md"), "kept only if skipped");
      return { cwd, dir };
    }

    it("skips it when the user says no", async () => {
      const { cwd, dir } = await withExisting();
      const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")]);
      const results = await addSkills({ cwd, registry, names: ["devtool-noir-agent-skill"], confirmReplace: async () => false });
      expect(results[0]?.status).toBe("skipped");
      expect(await readFile(path.join(dir, "SKILL.md"), "utf8")).toBe("my edited copy");
    });

    it("skips it when there is nobody to ask", async () => {
      const { cwd, dir } = await withExisting();
      const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")]);
      const results = await addSkills({ cwd, registry, names: ["devtool-noir-agent-skill"] });
      expect(results[0]?.status).toBe("skipped");
      expect(await readFile(path.join(dir, "SKILL.md"), "utf8")).toBe("my edited copy");
    });

    it("replaces it cleanly when the user says yes", async () => {
      const { cwd, dir } = await withExisting();
      const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")]);
      const results = await addSkills({ cwd, registry, names: ["devtool-noir-agent-skill"], confirmReplace: async () => true });
      expect(results[0]?.status).toBe("replaced");
      expect(await readFile(path.join(dir, "SKILL.md"), "utf8")).toContain("# devtool-noir-agent-skill");
      expect((await readdir(dir)).sort()).toEqual(["SKILL.md", "references"]);
      // No temporary or backup folders are left behind.
      expect(await readdir(skillsDir(cwd))).toEqual(["devtool-noir-agent-skill"]);
    });

    it("replaces it without asking with --overwrite", async () => {
      const { cwd } = await withExisting();
      const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")]);
      let asked = false;
      const results = await addSkills({
        cwd,
        registry,
        names: ["devtool-noir-agent-skill"],
        overwrite: true,
        confirmReplace: async () => {
          asked = true;
          return false;
        },
      });
      expect(asked).toBe(false);
      expect(results[0]?.status).toBe("replaced");
    });
  });

  describe("invalid skills", () => {
    it("rejects malformed names before calling the registry", async () => {
      const cwd = await tempProject();
      const { registry, requests } = fakeRegistry([skill("devtool-noir-agent-skill")]);
      await expect(addSkills({ cwd, registry, names: ["../evil"] })).rejects.toThrow("Not a valid skill name");
      expect(requests).toEqual([]);
    });

    it("rejects unknown skills and lists what exists, without writing anything", async () => {
      const cwd = await tempProject();
      const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")]);
      const error = await addSkills({ cwd, registry, names: ["devtool-noir-agent-skill", "nope"] }).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(CliError);
      expect((error as CliError).message).toContain("Unknown skill: nope");
      expect((error as CliError).hint).toContain("devtool-noir-agent-skill");
      await expect(readdir(skillsDir(cwd))).rejects.toThrow();
    });

    it("rejects a dependency the registry does not have", async () => {
      const cwd = await tempProject();
      const { registry } = fakeRegistry([skill("theme", { dependencies: ["missing"] })]);
      await expect(addSkills({ cwd, registry, names: ["theme"] })).rejects.toThrow('needs "missing"');
    });
  });
});
