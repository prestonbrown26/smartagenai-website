import { test, expect } from "@playwright/test"

test("admin routes redirect to login when unauthenticated", async ({ page }) => {
  await page.goto("/admin", { waitUntil: "domcontentloaded" })
  await expect(page.getByRole("heading", { name: /Admin login/i })).toBeVisible({
    timeout: 20_000
  })
  await expect(page).toHaveURL(/\/admin\/login/)
})

