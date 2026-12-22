import { defineConfig } from "@playwright/test";
import { settings } from "./config/settings";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  workers: 2,
  retries: 0,
  timeout: 40_000,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: settings.baseURL,
    viewport: { width: 1440, height: 900 },
    trace: "retain-on-failure",
    launchOptions: settings.chromiumExecutablePath
      ? { executablePath: settings.chromiumExecutablePath }
      : {},
  },
  webServer: {
    command: "npm run start",
    url: settings.baseURL,
    reuseExistingServer: settings.reuseExistingServer,
    timeout: 60_000,
  },
});
