import { defineConfig } from "vite-plus";
import { CORE_COMMAND_NAME } from "./src/cli/constants.ts";

export default defineConfig({
  pack: {
    entry: ["src/index.ts", "src/bin.ts"],
    dts: {
      generator: "tsrs",
    },
    exports: {
      bin: {
        [CORE_COMMAND_NAME]: "./src/bin.ts",
      },
      exclude: ["bin"],
    },
  },
});
