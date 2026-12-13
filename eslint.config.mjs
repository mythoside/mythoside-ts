import { defineConfig, globalIgnores } from "eslint/config";
import NextVitals from "eslint-config-next/core-web-vitals";
import NextTs from "eslint-config-next/typescript";

const EslintConfig = defineConfig([
  ...NextVitals,
  ...NextTs,
  {
    // Design tokens are named roles: two roles may share a value on purpose
    // (HoverRow and Paper are both white) and must stay free to diverge.
    files: ["src/Design/Tokens/**"],
    rules: { "@typescript-eslint/no-duplicate-enum-values": "off" },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Rust build output, including Tauri's generated JS.
    "src-tauri/target/**",
  ]),
]);

export default EslintConfig;
