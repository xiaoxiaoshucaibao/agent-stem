import type { Command } from "commander";
import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { CORE_HOME } from "../../shared/constants.ts";
import { CONFIG_COMMAND_NAME } from "../constants.ts";

export const CORE_HOME_GITIGNORE = `*
`;

export function configureProject(cwd = process.cwd()) {
  const home = resolve(cwd, CORE_HOME);
  mkdirSync(home, { recursive: true });
  writeFileSync(join(home, ".gitignore"), CORE_HOME_GITIGNORE);
}

export function registerConfig(program: Command): void {
  program
    .command(CONFIG_COMMAND_NAME)
    .description("Configure the current project")
    .action(() => {
      configureProject();
    });
}
