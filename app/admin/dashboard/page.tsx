"use client"

import { LayoutDashboard, Users, TrendingUp, DollarSign } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useData } from "@/lib/data-store"

export default function DashboardPage() {
  const { students, groups } = useData()

  // Calculate statistics from real data
  const totalStudents = students.length
  const activeStudents = students.filter((s) => s.status === "Active").length
  const totalGroups = groups.length
  const activeGroups = groups.filter((g) => g.status === "Active").length

  // Calculate payment rate
  const studentsWithPaidStatus = students.filter((s) => s.contract === "Signed").length
  const paymentRate = totalStudents > 0 ? ((studentsWithPaidStatus / totalStudents) * 100).toFixed(1) : "0.0"

  // Calculate total revenue
  const totalRevenue = students.reduce((sum, student) => sum + student.contractDetails.paid, 0)

  // Get recent activity (latest students)
  const recentStudents = [...students].sort((a, b) => b.id - a.id).slice(0, 4)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your college management system</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">{activeStudents} active students</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Groups</CardTitle>
            <LayoutDashboard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGroups}</div>
            <p className="text-xs text-muted-foreground">{totalGroups} total groups</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Contract Rate</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{paymentRate}%</div>
            <p className="text-xs text-muted-foreground">Signed contracts</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Collected payments</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates from your CRM</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentStudents.map((student, i) => (
                <div key={student.id} className="flex items-center gap-4 border-b pb-4 last:border-0 last:pb-0">
                  <div className="h-2 w-2 rounded-full bg-primary" />
                  <div className="flex-1 space-y-1">
                    <p className="text-sm font-medium leading-none">Student enrolled</p>
                    <p className="text-sm text-muted-foreground">{student.name}</p>
                  </div>
                  <div className="text-xs text-muted-foreground">{student.enrollmentDate}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>Key metrics at a glance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-sm font-medium">Pending Contracts</span>
                <span className="text-2xl font-bold">{students.filter((s) => s.contract === "Pending").length}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-sm font-medium">Active Students</span>
                <span className="text-2xl font-bold">{activeStudents}</span>
              </div>
              <div className="flex items-center justify-between border-b pb-3">
                <span className="text-sm font-medium">Total Groups</span>
                <span className="text-2xl font-bold">{totalGroups}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Inactive Students</span>
                <span className="text-2xl font-bold">{students.filter((s) => s.status === "Inactive").length}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
