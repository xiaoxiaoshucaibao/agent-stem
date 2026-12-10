import { Command } from "commander";
import packageJson from "../../package.json" with { type: "json" };
import { registerConfig } from "./commands/config.ts";
import { registerDSH } from "./commands/dsh.ts";
import { CORE_COMMAND_NAME } from "./constants.ts";

export function createProgram() {
  const program = new Command()
    .name(CORE_COMMAND_NAME)
    .description(packageJson.description)
    .version(packageJson.version);

  registerConfig(program);
  registerDSH(program);

  return program;
}
