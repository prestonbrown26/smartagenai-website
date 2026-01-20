import { test, expect } from "@playwright/test"

test("marketing pages render and CTA links", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" })
  await expect(
    page.getByRole("heading", {
      name: /Build trustworthy AI agents|SmartAgentAI MVP|SmartAgentAI/i
    })
  ).toBeVisible()

  await page.getByRole("navigation").getByRole("link", { name: "Solutions" }).click()
  await expect(page.getByRole("heading", { name: /Mission-ready AI programs/i })).toBeVisible()

  await page.getByRole("navigation").getByRole("link", { name: "About" }).click()
  await expect(
    page.getByRole("heading", { name: /platform built for regulated teams/i })
  ).toBeVisible()

  await page.getByRole("navigation").getByRole("link", { name: "Team" }).click()
  await expect(page.getByRole("heading", { name: /Built by operators/i })).toBeVisible()

  await page.getByRole("navigation").getByRole("link", { name: "FAQ" }).click()
  await expect(page.getByRole("heading", { name: /Answers for enterprise/i })).toBeVisible()

  await page.getByRole("navigation").getByRole("link", { name: "Blog" }).click()
  await expect(page.getByRole("heading", { name: /Insights from the field/i })).toBeVisible()

  await page.getByRole("navigation").getByRole("link", { name: "Contact" }).click()
  await expect(page.getByRole("heading", { name: /Talk with our team/i })).toBeVisible()

  const cta = page.getByRole("link", { name: /Book a call/i }).first()
  await expect(cta).toHaveAttribute("href", /cal\.com/)
})

