import { defineConfig } from "vite-plus";

export default defineConfig({
  pack: {
    entry: ["src/index.ts", "src/cli.ts"],
    dts: true,
    exports: true,
    publint: true,
  },
  run: {
    tasks: {
      typecheck: {
        command: "tsc",
        dependsOn: [{ task: "build", from: ["dependencies", "peerDependencies"] }],
      },
      test: {
        command: "vp test run --passWithNoTests",
        dependsOn: [{ task: "build", from: ["dependencies", "peerDependencies"] }],
      },
    },
  },
});
