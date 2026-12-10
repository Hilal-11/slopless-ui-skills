import { DEFAULT_REGISTRY_URL, REGISTRY_ENV, REQUEST_TIMEOUT_MS } from "./constants";
import { CliError, RegistryError } from "./errors";
import { isValidSkillName } from "./names";

export interface RegistryFile {
  /** Path inside the skill folder, always with forward slashes, e.g. `references/tokens.md`. */
  path: string;
  content: string;
  /** Text files are utf8. Binary files, such as images, are base64. */
  encoding?: "utf8" | "base64";
}

export interface RegistrySkillSummary {
  name: string;
  version: string;
  description: string;
  /** Other skills this one needs; they are installed with it. */
  dependencies: string[];
}

export interface RegistryIndex {
  version: 1;
  skills: RegistrySkillSummary[];
}

export interface RegistrySkill extends RegistrySkillSummary {
  files: RegistryFile[];
}

export type FetchLike = (url: string, init?: RequestInit) => Promise<Response>;

export interface Registry {
  readonly baseUrl: string;
  getIndex(): Promise<RegistryIndex>;
  getSkill(name: string): Promise<RegistrySkill>;
}

/** The --registry flag wins, then the environment variable, then the official registry. */
export function resolveRegistryUrl(flag?: string, env: NodeJS.ProcessEnv = process.env): string {
  const raw = (flag ?? env[REGISTRY_ENV] ?? DEFAULT_REGISTRY_URL).trim();
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new CliError(`"${raw}" is not a valid registry URL.`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new CliError(`The registry URL must start with https:// or http://, not "${url.protocol}".`);
  }
  return url.toString().replace(/\/+$/, "");
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const isStringArray = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === "string");

function invalid(what: string): RegistryError {
  return new RegistryError(
    `The registry returned an invalid ${what}.`,
    "Try again later. If it keeps happening, open an issue on GitHub.",
  );
}

function parseSummary(value: unknown, what: string): RegistrySkillSummary {
  if (!isRecord(value)) throw invalid(what);
  const { name, version, description } = value;
  const dependencies = value.dependencies ?? [];
  if (typeof name !== "string" || !isValidSkillName(name)) throw invalid(what);
  if (typeof version !== "string" || typeof description !== "string") throw invalid(what);
  if (!isStringArray(dependencies) || !dependencies.every(isValidSkillName)) throw invalid(what);
  return { name, version, description, dependencies };
}

export function parseIndex(value: unknown): RegistryIndex {
  if (!isRecord(value) || value.version !== 1 || !Array.isArray(value.skills)) {
    throw invalid("skill list");
  }
  return { version: 1, skills: value.skills.map((skill) => parseSummary(skill, "skill list")) };
}

export function parseSkill(value: unknown, expectedName: string): RegistrySkill {
  const what = `skill "${expectedName}"`;
  const summary = parseSummary(value, what);
  if (summary.name !== expectedName) throw invalid(what);
  const files = isRecord(value) ? value.files : undefined;
  if (!Array.isArray(files) || files.length === 0) throw invalid(what);
  const parsed = files.map((file): RegistryFile => {
    if (!isRecord(file) || typeof file.path !== "string" || typeof file.content !== "string") {
      throw invalid(what);
    }
    const encoding = file.encoding ?? "utf8";
    if (encoding !== "utf8" && encoding !== "base64") throw invalid(what);
    return { path: file.path, content: file.content, encoding };
  });
  return { ...summary, files: parsed };
}

export function createRegistry({
  baseUrl,
  fetch: fetchImpl = globalThis.fetch,
  timeoutMs = REQUEST_TIMEOUT_MS,
}: {
  baseUrl: string;
  fetch?: FetchLike;
  timeoutMs?: number;
}): Registry {
  const host = new URL(baseUrl).host;

  async function request(url: string): Promise<Response> {
    let lastError: unknown;
    // One retry covers a dropped connection; timeouts and HTTP errors are not retried.
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        return await fetchImpl(url, {
          signal: AbortSignal.timeout(timeoutMs),
          headers: { accept: "application/json" },
        });
      } catch (error) {
        lastError = error;
        if (error instanceof Error && (error.name === "TimeoutError" || error.name === "AbortError")) {
          throw new RegistryError(
            `The registry at ${host} did not answer within ${Math.round(timeoutMs / 1000)} seconds.`,
            "Check your connection and try again.",
          );
        }
      }
    }
    const reason = lastError instanceof Error ? ` (${lastError.message})` : "";
    throw new RegistryError(
      `Could not reach the registry at ${host}${reason}.`,
      "Check your internet connection, or point to another registry with --registry.",
    );
  }

  async function getJson(url: string, what: string): Promise<unknown | null> {
    const response = await request(url);
    if (response.status === 404) return null;
    if (!response.ok) {
      throw new RegistryError(
        `The registry answered ${response.status} ${response.statusText} for the ${what}.`,
        "Try again in a moment.",
      );
    }
    try {
      return await response.json();
    } catch {
      throw invalid(what);
    }
  }

  return {
    baseUrl,
    async getIndex() {
      const json = await getJson(`${baseUrl}/index.json`, "skill list");
      if (json === null) {
        throw new RegistryError(
          `No skill list was found at ${baseUrl}/index.json.`,
          "Check the --registry URL.",
        );
      }
      return parseIndex(json);
    },
    async getSkill(name) {
      if (!isValidSkillName(name)) throw new CliError(`"${name}" is not a valid skill name.`);
      const json = await getJson(`${baseUrl}/skills/${name}.json`, `skill "${name}"`);
      if (json === null) {
        throw new RegistryError(`The registry lists "${name}" but its files are missing.`, "Try again later.");
      }
      return parseSkill(json, name);
    },
  };
}
