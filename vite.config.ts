import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: {
    ignorePatterns: ["pnpm-lock.yaml", "**/dist"],
  },
  lint: {
    plugins: ["eslint", "typescript", "unicorn", "oxc", "import", "jsdoc", "node", "vitest"],
    categories: {
      correctness: "error",
      suspicious: "warn",
      perf: "warn",
    },
    rules: {
      "eslint/no-await-in-loop": "off",
    },
    ignorePatterns: ["**/dist"],
    options: { typeAware: true, typeCheck: true },
  },
});
