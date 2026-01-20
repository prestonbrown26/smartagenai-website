import { defineConfig } from "@playwright/test"

export default defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    navigationTimeout: 60_000
  },
  webServer: {
    command: "npm run dev",
    port: 3000,
    env: {
      NEXT_PUBLIC_API_URL: "http://localhost:8000"
    },
    reuseExistingServer: true,
    timeout: 120_000
  }
})

