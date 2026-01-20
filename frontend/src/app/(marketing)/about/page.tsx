import { MotionReveal } from "@/components/motion/reveal"
import { Badge } from "@/components/ui/badge"

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <MotionReveal>
        <div className="space-y-6">
        <Badge>About</Badge>
        <h1 className="text-4xl font-semibold tracking-tight">A platform built for regulated teams.</h1>
        <p className="text-lg text-neutral-600">
          SmartAgentAI gives operators the tooling they need to deploy AI safely. Our platform
          blends orchestration, knowledge, and governance into a single admin command center.
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <MotionReveal delay={0.05}>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="text-lg font-semibold">Human-aligned automation</h3>
              <p className="mt-2 text-sm text-neutral-600">
                Every workflow includes checkpoints, auditability, and escalation paths that keep
                humans in control.
              </p>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
              <h3 className="text-lg font-semibold">Enterprise-grade observability</h3>
              <p className="mt-2 text-sm text-neutral-600">
                From call logs to knowledge updates, every step is tracked for continuous
                improvement.
              </p>
            </div>
          </MotionReveal>
        </div>
        </div>
      </MotionReveal>
    </div>
  )
}

