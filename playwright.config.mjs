import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3100";

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.mts",
  workers: 1,
  use: { baseURL, trace: "retain-on-failure" },
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3100",
    cwd: "./apps/rendering-host",
    env: { ALDERWELL_DB_PATH: ":memory:" },
    url: baseURL,
    timeout: 60_000,
  },
});
