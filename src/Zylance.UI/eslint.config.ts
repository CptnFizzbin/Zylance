import fizzbin from "@cptn-fizzbin/eslint-plugin"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
  globalIgnores([
    "Generated/**",
    "Src/routeTree.gen.ts",
  ]),
  ...fizzbin.customize({
    filenames: {
      // Route files follow TanStack Router naming; entry points keep their conventional names.
      ignore: ["Src/Routes/**", "**/index.ts", "Src/main.tsx", "Src/env.ts"],
      filenameConventions: { "Src/**/*.{ts,tsx}": "PASCAL_CASE" },
    },
  }),
  ...fizzbin.configs.browser.map((config) => ({ ...config, files: ["Src/**"] })),
  {
    rules: {
      "no-console": ["error", { allow: ["debug", "warn", "error"] }],
    },
  },
  ...fizzbin.configs.node.map((config) => ({
    ...config,
    files: [
      "./vite.config.ts",
      "./eslint.config.ts",
    ],
  })),
  {
    files: ["./vite.config.ts"],
    rules: {
      "no-console": "off",
    },
  },
])
