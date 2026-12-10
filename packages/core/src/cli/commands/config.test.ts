import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Command } from "commander";
import { expect, test } from "vite-plus/test";
import { CORE_HOME } from "../../shared/constants.ts";
import { CONFIG_COMMAND_NAME } from "../constants.ts";
import { configureProject, CORE_HOME_GITIGNORE, registerConfig } from "./config.ts";

test("configureProject writes a gitignore that ignores the project home", () => {
  const cwd = mkdtempSync(join(tmpdir(), "agent-stem-"));
  try {
    configureProject(cwd);
    expect(readFileSync(join(cwd, CORE_HOME, ".gitignore"), "utf8")).toBe(CORE_HOME_GITIGNORE);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test("registerConfig adds the config command", () => {
  const program = new Command();
  registerConfig(program);

  expect(program.commands.map((command) => command.name())).toContain(CONFIG_COMMAND_NAME);
});
