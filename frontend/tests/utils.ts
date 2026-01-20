import type { Page, Route } from "@playwright/test"

export async function seedAuth(page: Page) {
  await page.addInitScript(() => {
    localStorage.setItem("smartagenai_access_token", "test-access")
    localStorage.setItem("smartagenai_refresh_token", "test-refresh")
  })
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS"
}

export function handleOptions(route: Route) {
  if (route.request().method() === "OPTIONS") {
    route.fulfill({ status: 204, headers: corsHeaders })
    return true
  }
  return false
}

export function jsonResponse(route: Route, body: unknown, status = 200) {
  return route.fulfill({
    status,
    headers: corsHeaders,
    contentType: "application/json",
    body: JSON.stringify(body)
  })
}

