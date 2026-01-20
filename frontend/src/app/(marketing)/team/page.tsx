import { MotionReveal } from "@/components/motion/reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const team = [
  { name: "Avery Chen", role: "CEO" },
  { name: "Jordan Patel", role: "CTO" },
  { name: "Riley Morgan", role: "Head of Product" },
  { name: "Samira Ortiz", role: "Head of Operations" }
]

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <MotionReveal>
        <div className="space-y-8">
        <Badge>Team</Badge>
        <h1 className="text-4xl font-semibold tracking-tight">Built by operators and engineers.</h1>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {team.map((member, index) => (
            <MotionReveal key={member.name} delay={index * 0.05}>
              <Card>
                <CardContent className="space-y-2">
                  <div className="h-24 w-full rounded-xl bg-neutral-100" />
                  <div>
                    <p className="text-sm font-semibold">{member.name}</p>
                    <p className="text-xs text-neutral-500">{member.role}</p>
                  </div>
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

