import Link from "next/link"

const links = [
  { href: "/solutions", label: "Solutions" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" }
]

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-neutral-600">© 2026 SmartAgentAI. All rights reserved.</p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-neutral-600">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-neutral-900">
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

