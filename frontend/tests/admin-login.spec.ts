import { test, expect } from "@playwright/test"

import { handleOptions, jsonResponse } from "./utils"

test("admin login succeeds and lands on overview", async ({ page }) => {
  await page.route("http://localhost:8000/api/auth/token/", async (route) => {
    if (handleOptions(route)) return
    return jsonResponse(route, { access: "token", refresh: "refresh" })
  })

  await page.goto("/admin/login", { waitUntil: "domcontentloaded" })
  await page.getByLabel("Email").fill("admin@example.com")
  await page.getByLabel("Password").fill("password123")
  await page.getByRole("button", { name: /sign in/i }).click()

  await expect(page.getByRole("heading", { name: /Overview/i })).toBeVisible({
    timeout: 10_000
  })
})

