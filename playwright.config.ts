import { defineConfig, devices } from "@playwright/test";

// The same sub-path as GitHub Pages, so that a wrong asset path fails here first.
const BASE = "/golden_ratio_color_picker/";
const PORT = 4173;
const url = `http://localhost:${PORT}${BASE}`;

export default defineConfig({
  testDir: "e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: url,
    locale: "fr-FR",
    // Smooth scrolling would move the page under the clicks.
    contextOptions: { reducedMotion: "reduce" },
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: devices["Desktop Chrome"] },
    { name: "firefox", use: devices["Desktop Firefox"] },
    { name: "webkit", use: devices["Desktop Safari"] },
    { name: "mobile", use: devices["iPhone 15"] },
  ],
  webServer: {
    command: `bun run build && bunx vite preview --base ${BASE} --port ${PORT} --strictPort`,
    url,
    reuseExistingServer: false,
  },
});
