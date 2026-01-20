import { test, expect } from "@playwright/test"

import { seedAuth } from "./utils"

test("admin overview renders", async ({ page }) => {
  await seedAuth(page)
  await page.goto("/admin", { waitUntil: "domcontentloaded" })
  await expect(page.getByRole("heading", { name: /Overview/i })).toBeVisible()
})

test("admin settings renders", async ({ page }) => {
  await seedAuth(page)
  await page.goto("/admin/settings", { waitUntil: "domcontentloaded" })
  await expect(page.getByRole("heading", { name: /Settings/i })).toBeVisible()
})

