/** Lowercase letters and digits in kebab-case, e.g. `devtool-noir-agent-skill` or `pretty-ui-agent-skill`. */
const SKILL_NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSkillName(name: string): boolean {
  return name.length > 0 && name.length <= 64 && SKILL_NAME.test(name);
}
