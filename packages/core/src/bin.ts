#!/usr/bin/env node
import { runDSH } from "./cli/commands/dsh.ts";
import { DSH_COMMAND_NAME } from "./cli/constants.ts";
import { createProgram } from "./cli/program.ts";

const passthrough = {
  [DSH_COMMAND_NAME]: runDSH,
};

function isPassthrough(command: string | undefined): command is keyof typeof passthrough {
  return command !== undefined && Object.hasOwn(passthrough, command);
}

const command = process.argv[2];

if (isPassthrough(command)) {
  await passthrough[command](process.argv);
} else {
  await createProgram().parseAsync(process.argv);
}
