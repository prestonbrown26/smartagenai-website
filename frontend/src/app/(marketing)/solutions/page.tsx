import Link from "next/link"

import { MotionReveal } from "@/components/motion/reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const solutions = [
  {
    title: "Support automation",
    body: "Deploy AI copilots that resolve tier-one tickets with human escalation safeguards."
  },
  {
    title: "Sales acceleration",
    body: "Qualify inbound leads, summarize calls, and enrich CRM updates in minutes."
  },
  {
    title: "Ops intelligence",
    body: "Turn call transcripts into structured insights for operational leaders."
  }
]

export default function SolutionsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <MotionReveal>
        <div className="space-y-10">
        <div className="space-y-4">
          <Badge>Solutions</Badge>
          <h1 className="text-4xl font-semibold tracking-tight">Mission-ready AI programs.</h1>
          <p className="text-lg text-neutral-600">
            Build custom workflows that combine governance, context, and automation across your
            enterprise stack.
          </p>
          <Button asChild>
            <Link href="https://cal.com" target="_blank">
              Book a call
            </Link>
          </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {solutions.map((solution, index) => (
            <MotionReveal key={solution.title} delay={index * 0.05}>
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold">{solution.title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">{solution.body}</p>
                </CardContent>
              </Card>
            </MotionReveal>
          ))}
        </div>
        </div>
      </MotionReveal>
    </div>
  )
}

