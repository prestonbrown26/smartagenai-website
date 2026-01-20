import { MotionReveal } from "@/components/motion/reveal"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader } from "@/components/ui/card"

const faqs = [
  {
    question: "How do you handle security and compliance?",
    answer:
      "We provide invite-only access, audit-ready logs, and configurable approval flows for sensitive workflows."
  },
  {
    question: "Can I bring my own models?",
    answer:
      "Yes. We support model-agnostic orchestration with configurable routing and monitoring."
  },
  {
    question: "What does onboarding look like?",
    answer:
      "We start with a discovery call, align on use cases, and launch a pilot within weeks."
  }
]

export default function FAQPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <MotionReveal>
        <div className="space-y-8">
        <Badge>FAQ</Badge>
        <h1 className="text-4xl font-semibold tracking-tight">Answers for enterprise teams.</h1>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <MotionReveal key={faq.question} delay={index * 0.05}>
              <Card>
                <CardHeader>
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-neutral-600">{faq.answer}</p>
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

