type Settings = Readonly<{
  baseURL: string;
  chromiumExecutablePath: string | undefined;
  reuseExistingServer: boolean;
}>;

export const settings: Settings = Object.freeze({
  baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:3000",
  chromiumExecutablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH || undefined,
  reuseExistingServer: !process.env.CI,
});
