import Link from "next/link"

import { Button } from "@/components/ui/button"
import { MotionReveal } from "@/components/motion/reveal"

export default function HomePage() {
  return (
    <div className="bg-white">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <MotionReveal>
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-orange-500">
              Enterprise AI orchestration
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 md:text-5xl">
              Build trustworthy AI agents that ship faster than the enterprise curve.
            </h1>
            <p className="text-lg text-neutral-600">
              SmartAgentAI is the control plane for secure, human-aligned AI workflows. Scale
              support, sales, and operations with an invite-only platform designed for regulated
              teams.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="https://cal.com" target="_blank">
                  Book a call
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/solutions">Explore solutions</Link>
              </Button>
            </div>
          </div>
          <div className="rounded-3xl border border-neutral-200 bg-neutral-50 p-8 shadow-sm">
            <div className="space-y-4">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-neutral-500">Live orchestration</p>
                <p className="text-xl font-semibold">Mission-control view of every AI action.</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-neutral-500">Risk-aware routing</p>
                <p className="text-xl font-semibold">Safety checks and human escalation built in.</p>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-neutral-500">Knowledge acceleration</p>
                <p className="text-xl font-semibold">Searchable intelligence from every call.</p>
              </div>
            </div>
          </div>
          </div>
        </MotionReveal>
      </section>

      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
          {[
            {
              title: "Compliance-first",
              body: "Role-based access, audit trails, and secure onboarding with invite-only access."
            },
            {
              title: "Full-stack visibility",
              body: "Unified logs, transcripts, and KPIs across every automated workflow."
            },
            {
              title: "Built for operators",
              body: "Empower leaders with search, insights, and fast iteration across agents."
            }
          ].map((item, index) => (
            <MotionReveal key={item.title} delay={index * 0.05}>
              <div className="rounded-2xl border border-neutral-200 bg-white p-6">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-neutral-600">{item.body}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </section>
    </div>
  )
}

