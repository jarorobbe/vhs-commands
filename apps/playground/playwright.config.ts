import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4324";

export default defineConfig({
  testDir: "./tests",
  use: { ...devices["Desktop Chrome"], baseURL },
  webServer: {
    command: "astro preview --host 127.0.0.1 --port 4324",
    url: baseURL,
  },
});
