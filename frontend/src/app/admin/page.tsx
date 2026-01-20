"use client"

import { Card, CardContent, CardHeader } from "@/components/ui/card"

const stats = [
  { label: "Active agents", value: "6" },
  { label: "Calls this week", value: "124" },
  { label: "Open reviews", value: "18" }
]

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Overview</h1>
        <p className="text-sm text-neutral-600">System snapshot for the week.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader>
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-400">{stat.label}</p>
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-semibold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
