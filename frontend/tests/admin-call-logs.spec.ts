import { test, expect } from "@playwright/test"

import { handleOptions, jsonResponse, seedAuth } from "./utils"

const logs = [
  {
    id: 1,
    external_id: "call_1",
    phone_number: "+15551234567",
    started_at: "2026-01-19T12:00:00Z",
    ended_at: "2026-01-19T12:03:00Z",
    duration_seconds: 180,
    transcript: "Hello from Retell.",
    recording_url: "https://example.com/recording.mp3",
    reviewed: false,
    created_at: "2026-01-19T12:00:00Z"
  }
]

test("call logs list and detail view render", async ({ page }) => {
  await seedAuth(page)

  await page.route("http://localhost:8000/api/call-logs/**", async (route) => {
    if (handleOptions(route)) return
    return jsonResponse(route, logs)
  })

  await page.goto("/admin/call-logs", { waitUntil: "domcontentloaded" })

  await expect(page.getByRole("heading", { name: /Call Logs/i })).toBeVisible()
  await expect(page.getByText("call_1")).toBeVisible({ timeout: 10_000 })

  await page.getByText("call_1").click()
  await expect(page.getByText(/Call detail/i)).toBeVisible()
  await expect(page.getByText(/Hello from Retell/i)).toBeVisible()
  await expect(page.getByRole("link", { name: /Listen/i })).toHaveAttribute(
    "href",
    /example\.com\/recording\.mp3/
  )
})

