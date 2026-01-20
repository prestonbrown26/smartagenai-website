import { test, expect } from "@playwright/test"

import { seedAuth } from "./utils"

test("admin blog CRUD uses local state", async ({ page }) => {
  await seedAuth(page)
  await page.goto("/admin/blog", { waitUntil: "domcontentloaded" })
  await page.getByLabel("Title").fill("Test post")
  await page.getByLabel("Excerpt").fill("Post excerpt")
  await page.getByRole("button", { name: /Publish/i }).click()
  await expect(page.getByText("Test post")).toBeVisible()
  await page.getByRole("button", { name: /Delete/i }).click()
  await expect(page.getByText("Test post")).toHaveCount(0)
})

test("admin FAQ CRUD uses local state", async ({ page }) => {
  await seedAuth(page)
  await page.goto("/admin/faq", { waitUntil: "domcontentloaded" })
  await page.getByLabel("Question").fill("What is SmartAgentAI?")
  await page.getByLabel("Answer").fill("An enterprise AI control plane.")
  await page.getByRole("button", { name: /Add FAQ/i }).click()
  await expect(page.getByText("What is SmartAgentAI?")).toBeVisible()
  await page.getByRole("button", { name: /Delete/i }).click()
  await expect(page.getByText("What is SmartAgentAI?")).toHaveCount(0)
})

