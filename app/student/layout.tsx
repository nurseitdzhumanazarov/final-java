"use client"

import type React from "react"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isAuthenticated, role } = useAuth()

  useEffect(() => {
    if (!isAuthenticated || role !== "student") {
      router.push("/login")
    }
  }, [isAuthenticated, role, router])

  if (!isAuthenticated || role !== "student") {
    return null
  }

  return <>{children}</>
}
