"use client"

import { useEffect } from "react"
import { usePathname, useRouter } from "next/navigation"

import { getAccessToken } from "@/lib/auth"

export function RequireAuth({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    if (pathname === "/admin/login") return
    const token = getAccessToken()
    if (!token) {
      router.push("/admin/login")
    }
  }, [router, pathname])

  return <>{children}</>
}

