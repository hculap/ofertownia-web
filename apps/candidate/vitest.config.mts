import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL(".", import.meta.url)),
      "server-only": fileURLToPath(new URL("./test/server-only.ts", import.meta.url)),
    },
  },
  test: {
    name: "candidate",
    environment: "jsdom",
    setupFiles: ["./vitest.setup.ts"],
    env: {
      OFFERS_API_URL: "http://offers.test",
      APPLICATIONS_API_URL: "http://applications.test",
      CANDIDATES_API_URL: "http://candidates.test",
    },
  },
});
