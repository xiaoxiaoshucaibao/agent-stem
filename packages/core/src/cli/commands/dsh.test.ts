import { resolve } from "node:path";
import { Command } from "commander";
import { expect, test } from "vite-plus/test";
import {
  CORE_COMMAND_NAME,
  DSH_AGENTS_HOME_PATH,
  DSH_COMMAND_NAME,
  DSH_HOME_PATH,
} from "../constants.ts";
import { argvForDSH, registerDSH, runDSH } from "./dsh.ts";

function restoreEnv(name: "DSH_HOME" | "DSH_AGENTS_HOME", value: string | undefined) {
  if (value === undefined) {
    delete process.env[name];
    return;
  }
  process.env[name] = value;
}

test("argvForDSH drops the subcommand and keeps the rest", () => {
  expect(
    argvForDSH(["node", "stem", DSH_COMMAND_NAME, "--", "--profile", "web", "--help"]),
  ).toEqual(["node", "stem", "--", "--profile", "web", "--help"]);
});

test("runDSH replaces process.argv and isolates the harness home", async () => {
  const previousArgv = process.argv;
  const previousHome = process.env.DSH_HOME;
  const previousAgentsHome = process.env.DSH_AGENTS_HOME;
  let seen: Array<string> | undefined;
  try {
    await runDSH(["node", "stem", DSH_COMMAND_NAME, "web", "--no-open"], async () => {
      seen = [...process.argv];
      expect(process.env.DSH_HOME).toBe(resolve(DSH_HOME_PATH));
      expect(process.env.DSH_AGENTS_HOME).toBe(resolve(DSH_AGENTS_HOME_PATH));
    });
  } finally {
    process.argv = previousArgv;
    restoreEnv("DSH_HOME", previousHome);
    restoreEnv("DSH_AGENTS_HOME", previousAgentsHome);
  }

  expect(seen).toEqual(["node", "stem", "web", "--no-open"]);
});

test("registerDSH adds the dsh command", () => {
  const program = new Command();
  registerDSH(program);

  expect(program.commands.map((command) => command.name())).toContain(DSH_COMMAND_NAME);
});

test("registerDSH rejects a direct commander invocation", async () => {
  const program = new Command();
  registerDSH(program);
  program.exitOverride();

  await expect(program.parseAsync(["node", "stem", DSH_COMMAND_NAME])).rejects.toThrow(
    `${CORE_COMMAND_NAME}: ${DSH_COMMAND_NAME} must be handled by the passthrough layer`,
  );
});
