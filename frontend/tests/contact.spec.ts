import { test, expect } from "@playwright/test"

import { handleOptions, jsonResponse } from "./utils"

test("contact form submits successfully", async ({ page }) => {
  await page.route("http://localhost:8000/api/contact/", async (route) => {
    if (handleOptions(route)) return
    if (route.request().method() === "POST") {
      return jsonResponse(route, { status: "sent" })
    }
    return route.fallback()
  })

  await page.goto("/contact", { waitUntil: "domcontentloaded" })
  await page.getByLabel("Name").fill("Test User")
  await page.getByLabel("Email").fill("test@example.com")
  await page.getByLabel("Message").fill("Hello there.")
  await page.getByRole("button", { name: /send message/i }).click()

  await expect(page.getByText(/Thanks! We will be in touch/i)).toBeVisible({
    timeout: 10_000
  })
})

