import { test, expect } from "@playwright/test"

import { handleOptions, jsonResponse, seedAuth } from "./utils"

test("knowledge base CRUD and search", async ({ page }) => {
  await seedAuth(page)

  let entries = [
    {
      id: 1,
      title: "Onboarding",
      content: "Welcome guide",
      created_at: "2026-01-01T00:00:00Z",
      updated_at: "2026-01-01T00:00:00Z"
    }
  ]

  await page.route("http://localhost:8000/api/kb/**", async (route) => {
    if (handleOptions(route)) return
    const url = new URL(route.request().url())
    const method = route.request().method()

    if (url.pathname.endsWith("/api/kb/search/")) {
      const query = url.searchParams.get("q") || ""
      const results = entries.filter((entry) =>
        `${entry.title} ${entry.content}`.toLowerCase().includes(query.toLowerCase())
      )
      return jsonResponse(route, { results })
    }

    if (url.pathname === "/api/kb/" && method === "GET") {
      return jsonResponse(route, entries)
    }

    if (url.pathname === "/api/kb/" && method === "POST") {
      const body = route.request().postDataJSON() as { title: string; content: string }
      const next = {
        id: entries.length + 1,
        title: body.title,
        content: body.content,
        created_at: "2026-01-02T00:00:00Z",
        updated_at: "2026-01-02T00:00:00Z"
      }
      entries = [next, ...entries]
      return jsonResponse(route, next, 201)
    }

    const match = url.pathname.match(/\/api\/kb\/(\d+)\//)
    if (match) {
      const id = Number(match[1])
      if (method === "PUT") {
        const body = route.request().postDataJSON() as { title: string; content: string }
        entries = entries.map((entry) =>
          entry.id === id ? { ...entry, ...body, updated_at: "2026-01-03T00:00:00Z" } : entry
        )
        return jsonResponse(route, entries.find((entry) => entry.id === id))
      }
      if (method === "DELETE") {
        entries = entries.filter((entry) => entry.id !== id)
        return route.fulfill({
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type, Authorization",
            "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS"
          }
        })
      }
    }

    return route.fallback()
  })

  await page.goto("/admin/kb", { waitUntil: "domcontentloaded" })

  await expect(page.getByText("Onboarding")).toBeVisible({ timeout: 10_000 })

  await page.getByLabel("Title").fill("Security")
  await page.getByLabel("Content").fill("Security policies")
  await page.getByRole("button", { name: /Create entry/i }).click()
  await expect(page.getByText("Security")).toBeVisible()

  await page.getByText("Security").click()
  await page.getByLabel("Content").fill("Updated security policies")
  await page.getByRole("button", { name: /Update entry/i }).click()
  await expect(page.getByText("Security")).toBeVisible()

  await page.getByPlaceholder("Search entries...").fill("security")
  await page.getByRole("button", { name: /Search/i }).click()
  await expect(page.getByText("Security")).toBeVisible()

  await page.getByText("Security").click()
  await page.getByRole("button", { name: /Delete/i }).click()
  await page.waitForTimeout(100)
  await expect(page.getByText("Security")).toHaveCount(0)
})

