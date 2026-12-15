import { defineConfig, devices } from "@playwright/test";

const production = process.env.PORTFOLIO_TEST_PRODUCTION === "1";
const baseURL = production ? "http://localhost:3100" : "http://localhost:3000";

export default defineConfig({
  testDir: "./e2e",
  use: { baseURL, ...devices["Desktop Chrome"] },
  webServer: {
    command: production ? "python3 -m http.server 3100 --directory out" : "corepack pnpm dev",
    url: baseURL,
    reuseExistingServer: !process.env.CI && !production,
    timeout: 120_000,
  },
});
