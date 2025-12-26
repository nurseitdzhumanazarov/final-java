"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function HomePage() {
  const router = useRouter()
  const { isAuthenticated, role } = useAuth()

  useEffect(() => {
    if (isAuthenticated) {
      if (role === "admin") {
        router.push("/admin/dashboard")
      } else if (role === "student") {
        router.push("/student/profile")
      }
    } else {
      router.push("/login")
    }
  }, [isAuthenticated, role, router])

  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-muted-foreground">Loading...</div>
    </div>
  )
}
