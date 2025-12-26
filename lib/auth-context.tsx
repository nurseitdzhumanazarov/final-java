"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

type UserRole = "admin" | "student" | null

interface AuthContextType {
  role: UserRole
  userId: number | null
  login: (email: string, password: string, userRole: UserRole) => boolean
  logout: () => void
  isAuthenticated: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<UserRole>(null)
  const [userId, setUserId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const savedRole = localStorage.getItem("role") as UserRole
    const savedUserId = localStorage.getItem("userId")
    if (savedRole) {
      setRole(savedRole)
      setUserId(savedUserId ? Number.parseInt(savedUserId) : null)
    }
    setIsLoading(false)
  }, [])

  const login = (email: string, password: string, userRole: UserRole) => {
    // Mock authentication logic
    if (userRole === "admin" && email && password) {
      setRole("admin")
      setUserId(0)
      localStorage.setItem("role", "admin")
      localStorage.setItem("userId", "0")
      return true
    } else if (userRole === "student" && email && password) {
      // For student login, we use email to find the student ID
      setRole("student")
      // In a real app, we'd validate against student data
      // For now, using a fixed student ID
      const studentId = 1
      setUserId(studentId)
      localStorage.setItem("role", "student")
      localStorage.setItem("userId", studentId.toString())
      return true
    }
    return false
  }

  const logout = () => {
    setRole(null)
    setUserId(null)
    localStorage.removeItem("role")
    localStorage.removeItem("userId")
  }

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    )
  }

  return (
    <AuthContext.Provider
      value={{
        role,
        userId,
        login,
        logout,
        isAuthenticated: role !== null,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
