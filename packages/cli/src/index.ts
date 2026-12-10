import path from "node:path";
import { cancel, confirm, intro, isCancel, isCI, log, outro, spinner } from "@clack/prompts";
import { Command } from "commander";
import { version } from "../package.json";
import { SKILLS_DIR } from "./constants";
import { CliError } from "./errors";
import { isSkillInstalled } from "./install";
import { addSkills, initProject, type InstallResult } from "./operations";
import { createRegistry, resolveRegistryUrl } from "./registry";

const DOCS = "https://slopless-ui-skills.vercel.app/docs/cli";
const skillsPath = (name?: string) => (name ? path.join(SKILLS_DIR, name) : SKILLS_DIR).replace(/\\/g, "/");
const interactive = () => Boolean(process.stdin.isTTY && process.stdout.isTTY) && !isCI();

interface GlobalOptions {
  cwd?: string;
  registry?: string;
}

function projectDir(options: GlobalOptions): string {
  return path.resolve(options.cwd ?? process.cwd());
}

async function runInit(options: GlobalOptions) {
  const cwd = projectDir(options);
  intro("SloplessUI");
  const { created, agents } = await initProject(cwd);
  log.success(created ? `Created ${skillsPath()}` : `${skillsPath()} is already set up`);

  log.info(`Claude Code reads skills from ${skillsPath()}.`);
  for (const agent of agents) {
    if (!agent.supported) log.warn(`${agent.name} detected. Skills for ${agent.name} are coming soon.`);
  }
  outro("Ready. Add a skill with: npx sloplessui add <skill>   (see them all: npx sloplessui list)");
}

const describe = (result: InstallResult) => {
  const where = skillsPath(result.name);
  if (result.status === "skipped") return `Kept your copy of ${result.name}. Add --overwrite to replace it.`;
  const verb = result.status === "replaced" ? "Replaced" : "Installed";
  return `${verb} ${result.name} ${result.version} → ${where} (${result.files} files)`;
};

async function runAdd(names: string[], options: GlobalOptions & { overwrite?: boolean }) {
  const cwd = projectDir(options);
  const registry = createRegistry({ baseUrl: resolveRegistryUrl(options.registry) });
  intro("SloplessUI");

  const progress = spinner();
  progress.start(names.length === 1 ? `Fetching ${names[0]}` : `Fetching ${names.length} skills`);
  let spinning = true;
  const stopSpinner = (message?: string) => {
    if (spinning) progress.stop(message);
    spinning = false;
  };

  try {
    const results = await addSkills({
      cwd,
      registry,
      names,
      overwrite: options.overwrite,
      confirmReplace: async (skill) => {
        stopSpinner(`Fetched ${skill.name}`);
        if (!interactive()) return false;
        const answer = await confirm({
          message: `${skill.name} is already installed in ${skillsPath(skill.name)}. Replace it?`,
          initialValue: false,
        });
        if (isCancel(answer)) {
          cancel("Cancelled. Nothing else was changed.");
          process.exit(1);
        }
        return answer;
      },
      onResult: (result) => {
        stopSpinner(result.status === "skipped" ? undefined : "Fetched from the registry");
        if (result.status === "skipped") log.warn(describe(result));
        else log.success(describe(result));
      },
    });

    const changed = results.filter((result) => result.status !== "skipped").length;
    if (changed === 0) outro("Nothing was changed.");
    else outro(`Done. Your agent picks up ${changed === 1 ? "the skill" : "the skills"} in its next session.`);
  } catch (error) {
    stopSpinner("Could not install");
    throw error;
  }
}

async function runList(options: GlobalOptions) {
  const cwd = projectDir(options);
  const registry = createRegistry({ baseUrl: resolveRegistryUrl(options.registry) });
  intro("SloplessUI skills");
  const progress = spinner();
  progress.start("Fetching the skill list");
  let index;
  try {
    index = await registry.getIndex();
  } finally {
    progress.stop(index ? `${index.skills.length} available` : "Stopped");
  }
  if (index.skills.length === 0) {
    outro("No skills are published yet.");
    return;
  }
  const width = Math.max(...index.skills.map((skill) => skill.name.length));
  for (const skill of index.skills) {
    const installed = (await isSkillInstalled(cwd, skill.name)) ? "  (installed)" : "";
    const summary = skill.description.length > 90 ? `${skill.description.slice(0, 87)}...` : skill.description;
    log.message(`${skill.name.padEnd(width)}  ${skill.version}${installed}\n${summary}`);
  }
  outro("Install one with: npx sloplessui add <skill>");
}

function reportError(error: unknown) {
  if (error instanceof CliError) {
    log.error(error.message);
    if (error.hint) log.info(error.hint);
  } else {
    log.error(`Something went wrong: ${error instanceof Error ? error.message : String(error)}`);
    log.info(`Please report it: https://github.com/Hilal-11/slopless-ui-skills/issues`);
  }
  process.exitCode = 1;
}

const program = new Command()
  .name("sloplessui")
  .description("Install SloplessUI design skills for your AI coding agent.")
  .version(version, "-v, --version", "Show the version")
  .helpOption("-h, --help", "Show help")
  .option("--cwd <dir>", "Project folder (default: the current folder)")
  .option("--registry <url>", "Registry to install from (or set SLOPLESSUI_REGISTRY_URL)")
  .showHelpAfterError()
  .addHelpText(
    "after",
    `
Examples:
  npx sloplessui init                          Set up .claude/skills in this project
  npx sloplessui add devtool-noir-agent-skill              Install a skill
  npx sloplessui add skill-one skill-two       Install several skills
  npx sloplessui list                          Show every available skill

Docs: ${DOCS}`,
  );

program
  .command("init")
  .description("Set up SloplessUI in this project (safe to run again)")
  .action(async () => runInit(program.opts<GlobalOptions>()).catch(reportError));

program
  .command("add")
  .description("Install one or more skills into .claude/skills")
  .argument("<skills...>", "Skill names, e.g. devtool-noir-agent-skill")
  .option("-o, --overwrite", "Replace skills that are already installed, without asking")
  .action(async (skills: string[], options: { overwrite?: boolean }) =>
    runAdd(skills, { ...program.opts<GlobalOptions>(), ...options }).catch(reportError),
  );

program
  .command("list")
  .description("Show the skills you can install")
  .action(async () => runList(program.opts<GlobalOptions>()).catch(reportError));

await program.parseAsync(process.argv);
