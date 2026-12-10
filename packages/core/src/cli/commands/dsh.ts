import type { Command } from "commander";
import { resolve } from "node:path";
import { runCli } from "@deepseek-ai/dsh/lib/bin.js";
import {
  CORE_COMMAND_NAME,
  DSH_AGENTS_HOME_PATH,
  DSH_COMMAND_NAME,
  DSH_HOME_PATH,
} from "../constants.ts";

/**
 * Remove the leading command token. `@deepseek-ai/dsh`'s `runCli` reads
 * `process.argv` and would use that token as the profile name.
 */
export function argvForDSH(argv: ReadonlyArray<string>): Array<string> {
  const [node, script, command, ...rest] = argv;
  if (command !== DSH_COMMAND_NAME) {
    throw new Error(`${CORE_COMMAND_NAME}: expected the ${DSH_COMMAND_NAME} subcommand`);
  }
  return [node, script, ...rest];
}

export async function runDSH(
  argv: ReadonlyArray<string>,
  run: () => Promise<void> = runCli,
): Promise<void> {
  process.argv = argvForDSH(argv);
  process.env.DSH_HOME = resolve(DSH_HOME_PATH);
  process.env.DSH_AGENTS_HOME = resolve(DSH_AGENTS_HOME_PATH);
  await run();
}

export function registerDSH(program: Command): void {
  program
    .command(`${DSH_COMMAND_NAME} [args...]`)
    .description(`Forward the remaining arguments to ${DSH_COMMAND_NAME}`)
    .action(() => {
      throw new Error(
        `${CORE_COMMAND_NAME}: ${DSH_COMMAND_NAME} must be handled by the passthrough layer`,
      );
    });
}
