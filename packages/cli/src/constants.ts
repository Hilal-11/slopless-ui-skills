import path from "node:path";

/** Where skills are served from. Override with --registry or SLOPLESSUI_REGISTRY_URL. */
export const DEFAULT_REGISTRY_URL = "https://slopless-ui-skills.vercel.app/registry";
export const REGISTRY_ENV = "SLOPLESSUI_REGISTRY_URL";

/** Claude Code reads project skills from here. */
export const SKILLS_DIR = path.join(".claude", "skills");

export const REQUEST_TIMEOUT_MS = 15_000;

/** Guards against a broken or hostile registry filling the disk. */
export const MAX_FILE_BYTES = 1_000_000;
export const MAX_SKILL_BYTES = 5_000_000;
export const MAX_SKILL_FILES = 500;

/** Temporary folders inside the skills directory start with this, so they are easy to spot and clean up. */
export const TEMP_PREFIX = ".sloplessui-";
