import { describe, expect, it } from "vitest";
import { RegistryError } from "../src/errors";
import { addSkills } from "../src/operations";
import { createRegistry, resolveRegistryUrl, type FetchLike } from "../src/registry";
import { fakeRegistry, skill, tempProject } from "./helpers";

const registryWith = (fetch: FetchLike, timeoutMs?: number) =>
  createRegistry({ baseUrl: "https://registry.test/registry", fetch, timeoutMs });

describe("registry", () => {
  it("explains a network failure after one retry", async () => {
    let calls = 0;
    const registry = registryWith(async () => {
      calls++;
      throw new TypeError("fetch failed");
    });
    const error = await registry.getIndex().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(RegistryError);
    expect((error as RegistryError).message).toContain("Could not reach the registry at registry.test");
    expect(calls).toBe(2);
  });

  it("explains a timeout", async () => {
    const registry = registryWith(
      (_url, init) =>
        new Promise((_resolve, reject) => {
          init?.signal?.addEventListener("abort", () => reject(init.signal?.reason));
        }),
      20,
    );
    await expect(registry.getIndex()).rejects.toThrow("did not answer");
  });

  it("explains a server error", async () => {
    const registry = registryWith(async () => new Response("down", { status: 503, statusText: "Service Unavailable" }));
    await expect(registry.getIndex()).rejects.toThrow("503");
  });

  it("rejects a response that is not JSON", async () => {
    const registry = registryWith(async () => new Response("<html>", { status: 200 }));
    await expect(registry.getIndex()).rejects.toThrow("invalid skill list");
  });

  it("rejects a skill whose files are malformed", async () => {
    const cwd = await tempProject();
    const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")], {
      skillsOverride: { "devtool-noir-agent-skill": { name: "devtool-noir-agent-skill", version: "1", description: "", files: [{ path: 1 }] } },
    });
    await expect(addSkills({ cwd, registry, names: ["devtool-noir-agent-skill"] })).rejects.toThrow("invalid");
  });

  it("rejects a skill that answers with another name", async () => {
    const cwd = await tempProject();
    const { registry } = fakeRegistry([skill("devtool-noir-agent-skill")], {
      skillsOverride: { "devtool-noir-agent-skill": skill("something-else") },
    });
    await expect(addSkills({ cwd, registry, names: ["devtool-noir-agent-skill"] })).rejects.toThrow("invalid");
  });

  it("picks the registry URL from the flag, then the environment, then the default", () => {
    expect(resolveRegistryUrl("http://localhost:3000/registry/", {})).toBe("http://localhost:3000/registry");
    expect(resolveRegistryUrl(undefined, { SLOPLESSUI_REGISTRY_URL: "https://mirror.test/r" })).toBe("https://mirror.test/r");
    expect(resolveRegistryUrl(undefined, {})).toBe("https://slopless-ui-skills.vercel.app/registry");
    expect(() => resolveRegistryUrl("ftp://x", {})).toThrow("https://");
  });
});
