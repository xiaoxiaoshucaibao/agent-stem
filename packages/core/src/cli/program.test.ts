import { CommanderError } from "commander";
import { expect, test } from "vite-plus/test";
import packageJson from "../../package.json" with { type: "json" };
import { CORE_COMMAND_NAME, DSH_COMMAND_NAME } from "./constants.ts";
import { createProgram } from "./program.ts";

async function parseProgram(args: ReadonlyArray<string>) {
  let stdout = "";
  let stderr = "";
  const program = createProgram();
  program.exitOverride();
  program.configureOutput({
    writeOut(text) {
      stdout += text;
    },
    writeErr(text) {
      stderr += text;
    },
  });

  try {
    await program.parseAsync(["node", "stem", ...args]);
  } catch (error) {
    if (!(error instanceof CommanderError)) {
      throw error;
    }
    return { stdout, stderr, error };
  }
  return { stdout, stderr, error: undefined };
}

test("stem --version is stem's version", async () => {
  const result = await parseProgram(["--version"]);

  expect(result.error?.code).toBe("commander.version");
  expect(result.error?.exitCode).toBe(0);
  expect(result.stdout).toBe(`${packageJson.version}\n`);
});

test("stem without a command shows stem help", async () => {
  const result = await parseProgram([]);

  expect(result.error?.code).toBe("commander.help");
  expect(result.error?.exitCode).toBe(1);
  expect(result.stderr).toContain(CORE_COMMAND_NAME);
  expect(result.stderr).toContain(DSH_COMMAND_NAME);
  expect(result.stderr).not.toContain("--profile <name> is required");
});

test("stem --help lists the dsh command", async () => {
  const result = await parseProgram(["--help"]);

  expect(result.error?.code).toBe("commander.helpDisplayed");
  expect(result.error?.exitCode).toBe(0);
  expect(result.stdout).toContain(CORE_COMMAND_NAME);
  expect(result.stdout).toContain(DSH_COMMAND_NAME);
});

test("an unknown stem command is rejected", async () => {
  const result = await parseProgram(["web"]);

  expect(result.error?.code).toBe("commander.unknownCommand");
  expect(result.stderr).toContain("web");
});
