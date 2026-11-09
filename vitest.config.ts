import { defineConfig } from "vitest/config";

// `pnpm vitest` w katalogu głównym uruchamia testy wszystkich aplikacji i pakietów.
export default defineConfig({
  test: {
    projects: ["apps/*/vitest.config.mts", "packages/*/vitest.config.ts"],
  },
});
