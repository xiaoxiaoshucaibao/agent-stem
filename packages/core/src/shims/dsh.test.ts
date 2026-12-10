import { expect, test } from "vite-plus/test";
import packageJson from "../../package.json" with { type: "json" };

const versionFromDependency = packageJson.dependencies["@deepseek-ai/dsh"];
const versionFromEngine = packageJson.engines.dsh;

test("@deepseek-ai/dsh and engines.dsh are the same string", () => {
  expect(versionFromDependency).toBeTypeOf("string");
  expect(versionFromEngine).toBeTypeOf("string");
  expect(versionFromDependency).toBe(versionFromEngine);
});

test("Recheck if dsh.d.ts is still needed.", () => {
  expect(versionFromDependency).toBe("0.2.2-rc.5");
});
