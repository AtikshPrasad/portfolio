import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests",
  use: { baseURL: "http://localhost:3201" },
  webServer: { command: "npx next build && npx wrangler pages dev --port 3201", url: "http://localhost:3201", timeout: 180_000, reuseExistingServer: false },
  projects: [
    { name: "390", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
    { name: "768", use: { viewport: { width: 768, height: 1024 } } },
    { name: "1440", use: { viewport: { width: 1440, height: 900 } } },
  ],
});
