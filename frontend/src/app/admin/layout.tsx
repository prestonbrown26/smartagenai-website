"use client"

import { usePathname } from "next/navigation"

import { AdminSidebar } from "@/components/admin/sidebar"
import { RequireAuth } from "@/components/admin/require-auth"

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  if (pathname === "/admin/login") {
    return <div className="min-h-screen bg-neutral-50">{children}</div>
  }

  return (
    <RequireAuth>
      <div className="flex min-h-screen bg-neutral-50">
        <AdminSidebar />
        <div className="flex-1 p-8">{children}</div>
      </div>
    </RequireAuth>
  )
}

