import Image from "next/image"
import Link from "next/link"

import { Button } from "@/components/ui/button"

const links = [
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
]

export function SiteHeader() {
  return (
    <header className="border-b border-neutral-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/SmartagenAI-Logo.png"
            alt="SmartAgentAI"
            width={1323}
            height={341}
            className="h-16 w-auto"
            priority
          />
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-neutral-600 md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-neutral-900">
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button asChild className="bg-neutral-900 text-white hover:bg-neutral-800">
            <Link href="https://cal.com" target="_blank">
              Book a call
            </Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/admin/login">Admin login</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}

