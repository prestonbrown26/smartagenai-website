"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { clearTokens } from "@/lib/auth"

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/call-logs", label: "Call Logs" },
  { href: "/admin/kb", label: "Knowledge Base" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/faq", label: "FAQ" },
  { href: "/admin/settings", label: "Settings" }
]

export function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const onLogout = () => {
    clearTokens()
    router.push("/admin/login")
  }

  return (
    <aside className="flex h-full w-64 flex-col border-r border-neutral-200 bg-white px-4 py-6">
      <div className="mb-6 text-lg font-semibold">SmartAgentAI</div>
      <nav className="flex-1 space-y-1 text-sm">
        {links.map((link) => {
          const isActive = pathname === link.href
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center rounded-md px-3 py-2 ${
                isActive ? "bg-orange-50 text-orange-700" : "text-neutral-600 hover:bg-neutral-50"
              }`}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>
      <Button variant="outline" onClick={onLogout}>
        Sign out
      </Button>
    </aside>
  )
}

