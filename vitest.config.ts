import react from "@vitejs/plugin-react";
import path from "path";
import { configDefaults, defineConfig } from "vitest/config";
import { studies } from "./src/lib/prebuild";

export default defineConfig({
  plugins: [react()],
  define: {__STUDY_HTML__: JSON.stringify(studies)},
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    css: true,
    exclude: [...configDefaults.exclude, ".worktrees/**", "tmp/**"],
  },
});
