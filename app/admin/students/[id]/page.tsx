"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ChevronLeft, Mail, Phone, MapPin, FileText, DollarSign, Pencil } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { useData } from "@/lib/data-store"
import { EditStudentDialog } from "@/components/edit-student-dialog"

export default function StudentDetailsPage() {
  const params = useParams()
  const { getStudentById } = useData()
  const student = getStudentById(Number.parseInt(params.id as string))
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false)

  if (!student) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Link href="/admin/students">
            <Button variant="ghost" size="sm">
              <ChevronLeft className="mr-2 h-4 w-4" />
              Back to Students
            </Button>
          </Link>
        </div>
        <div className="text-center py-12">
          <p className="text-muted-foreground">Student not found</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/students">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="mr-2 h-4 w-4" />
            Back to Students
          </Button>
        </Link>
      </div>

      <div className="flex items-start gap-6">
        <Avatar className="h-20 w-20">
          <AvatarImage src={student.avatar || "/placeholder.svg"} alt={student.name} />
          <AvatarFallback className="text-xl">
            {student.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight">{student.name}</h1>
              <p className="text-muted-foreground mt-1">{student.group}</p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant={student.status === "Active" ? "default" : "secondary"}>{student.status}</Badge>
              <Button onClick={() => setIsEditDialogOpen(true)} size="sm">
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-4 text-sm">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Mail className="h-4 w-4" />
              {student.email}
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              {student.phone}
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Parent Information</CardTitle>
            <CardDescription>Primary contact and guardian details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm font-medium text-muted-foreground">Name</div>
              <div className="mt-1 font-medium">{student.parent.name}</div>
            </div>
            <Separator />
            <div>
              <div className="text-sm font-medium text-muted-foreground">Relationship</div>
              <div className="mt-1">{student.parent.relationship}</div>
            </div>
            <Separator />
            <div>
              <div className="text-sm font-medium text-muted-foreground">Email</div>
              <div className="mt-1 flex items-center gap-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                {student.parent.email}
              </div>
            </div>
            <Separator />
            <div>
              <div className="text-sm font-medium text-muted-foreground">Phone</div>
              <div className="mt-1 flex items-center gap-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                {student.parent.phone}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Address</CardTitle>
            <CardDescription>Student residential information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div className="space-y-1">
                <div className="font-medium">{student.address.street}</div>
                <div className="text-sm text-muted-foreground">
                  {student.address.city}, {student.address.state} {student.address.zip}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            <CardTitle>Contract Information</CardTitle>
          </div>
          <CardDescription>Student enrollment contract details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-5">
            <div>
              <div className="text-sm font-medium text-muted-foreground">Status</div>
              <div className="mt-2">
                <Badge variant="default">{student.contractDetails.status}</Badge>
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Total Amount</div>
              <div className="mt-2 text-lg font-bold">${student.contractDetails.totalAmount.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Discount</div>
              <div className="mt-2 text-lg font-semibold text-green-600">
                -${student.contractDetails.discount.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Paid</div>
              <div className="mt-2 text-lg font-semibold">${student.contractDetails.paid.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm font-medium text-muted-foreground">Remaining</div>
              <div className="mt-2 text-lg font-bold text-destructive">
                ${student.contractDetails.remaining.toLocaleString()}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            <CardTitle>Payment History</CardTitle>
          </div>
          <CardDescription>Track all tuition payments and transactions</CardDescription>
        </CardHeader>
        <CardContent>
          {student.payments.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No payment history yet</div>
          ) : (
            <div className="space-y-4">
              {student.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        payment.status === "Paid" ? "bg-primary" : "bg-muted-foreground"
                      }`}
                    />
                    <div>
                      <div className="font-medium">{payment.date}</div>
                      <div className="text-sm text-muted-foreground">{payment.method}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="font-semibold">{payment.amount}</div>
                    </div>
                    <Badge
                      variant={payment.status === "Paid" ? "default" : "secondary"}
                      className="w-20 justify-center"
                    >
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <EditStudentDialog student={student} open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen} />
    </div>
  )
}
