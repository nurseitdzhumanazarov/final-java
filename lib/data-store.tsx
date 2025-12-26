"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

export interface Student {
  id: number
  name: string
  email: string
  password: string
  group: string
  groupId: number
  contract: string
  paid: string
  status: string
  avatar: string
  phone: string
  enrollmentDate: string
  parent: {
    name: string
    email: string
    phone: string
    relationship: string
  }
  address: {
    street: string
    city: string
    state: string
    zip: string
  }
  contractDetails: {
    status: string
    signedDate: string
    term: string
    totalAmount: number
    discount: number
    paid: number
    remaining: number
  }
  payments: Array<{
    id: number
    date: string
    amount: string
    status: string
    method: string
  }>
}

interface Group {
  id: number
  name: string
  students: number
  program: string
  status: string
  description?: string
}

interface DataContextType {
  students: Student[]
  groups: Group[]
  addStudent: (student: Omit<Student, "id">) => void
  updateStudent: (student: Student) => void
  addGroup: (group: Omit<Group, "id" | "students">) => void
  updateGroup: (id: number, group: Partial<Group>) => void
  getStudentsByGroup: (groupId: number) => Student[]
  getGroupById: (id: number) => Group | undefined
  getStudentById: (id: number) => Student | undefined
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const initialStudents: Student[] = [
  {
    id: 1,
    name: "Emma Thompson",
    email: "emma.t@college.edu",
    password: "student123",
    group: "Computer Science 2025",
    groupId: 1,
    contract: "Signed",
    paid: "$12,450",
    status: "Active",
    avatar: "/diverse-woman-portrait.png",
    phone: "+1 (555) 123-4567",
    enrollmentDate: "September 1, 2023",
    parent: {
      name: "Robert Thompson",
      email: "robert.t@email.com",
      phone: "+1 (555) 987-6543",
      relationship: "Father",
    },
    address: {
      street: "1234 Maple Street",
      city: "Springfield",
      state: "IL",
      zip: "62701",
    },
    contractDetails: {
      status: "Signed",
      signedDate: "August 15, 2023",
      term: "4 Years",
      totalAmount: 48000,
      discount: 0,
      paid: 36000,
      remaining: 12000,
    },
    payments: [
      { id: 1, date: "Sep 1, 2023", amount: "$12,000", status: "Paid", method: "Bank Transfer" },
      { id: 2, date: "Jan 1, 2024", amount: "$12,000", status: "Paid", method: "Credit Card" },
      { id: 3, date: "May 1, 2024", amount: "$12,000", status: "Paid", method: "Bank Transfer" },
      { id: 4, date: "Sep 1, 2024", amount: "$12,000", status: "Pending", method: "Pending" },
    ],
  },
  {
    id: 2,
    name: "James Wilson",
    email: "james.w@college.edu",
    password: "student123",
    group: "Business Administration 2024",
    groupId: 2,
    contract: "Signed",
    paid: "$11,200",
    status: "Active",
    avatar: "/man.jpg",
    phone: "+1 (555) 234-5678",
    enrollmentDate: "September 1, 2022",
    parent: {
      name: "Sarah Wilson",
      email: "sarah.w@email.com",
      phone: "+1 (555) 876-5432",
      relationship: "Mother",
    },
    address: {
      street: "567 Oak Avenue",
      city: "Chicago",
      state: "IL",
      zip: "60601",
    },
    contractDetails: {
      status: "Signed",
      signedDate: "August 10, 2022",
      term: "4 Years",
      totalAmount: 44800,
      discount: 2000,
      paid: 33600,
      remaining: 11200,
    },
    payments: [
      { id: 1, date: "Sep 1, 2022", amount: "$11,200", status: "Paid", method: "Bank Transfer" },
      { id: 2, date: "Jan 1, 2023", amount: "$11,200", status: "Paid", method: "Bank Transfer" },
      { id: 3, date: "May 1, 2023", amount: "$11,200", status: "Paid", method: "Credit Card" },
      { id: 4, date: "Sep 1, 2023", amount: "$11,200", status: "Pending", method: "Pending" },
    ],
  },
]

const initialGroups: Group[] = [
  { id: 1, name: "Computer Science 2025", students: 48, program: "Bachelor of Science", status: "Active" },
  { id: 2, name: "Business Administration 2024", students: 62, program: "Bachelor of Business", status: "Active" },
  { id: 3, name: "Engineering Cohort A", students: 35, program: "Bachelor of Engineering", status: "Active" },
  { id: 4, name: "Data Science Masters", students: 24, program: "Master of Science", status: "Active" },
  { id: 5, name: "Nursing Program 2025", students: 41, program: "Bachelor of Nursing", status: "Active" },
  { id: 6, name: "Architecture Studio", students: 28, program: "Bachelor of Architecture", status: "Active" },
]

export function DataProvider({ children }: { children: ReactNode }) {
  const [students, setStudents] = useState<Student[]>(initialStudents)
  const [groups, setGroups] = useState<Group[]>(initialGroups)

  const addStudent = (student: Omit<Student, "id">) => {
    const newStudent = { ...student, id: students.length + 1 }
    setStudents([...students, newStudent])

    // Update group student count
    const groupIndex = groups.findIndex((g) => g.id === student.groupId)
    if (groupIndex !== -1) {
      const updatedGroups = [...groups]
      updatedGroups[groupIndex].students += 1
      setGroups(updatedGroups)
    }
  }

  const updateStudent = (student: Student) => {
    setStudents(
      students.map((s) =>
        s.id === student.id
          ? {
              ...student,
              paid: `$${student.contractDetails.paid.toLocaleString()}`,
            }
          : s,
      ),
    )
  }

  const addGroup = (group: Omit<Group, "id" | "students">) => {
    const newGroup = { ...group, id: groups.length + 1, students: 0 }
    setGroups([...groups, newGroup])
  }

  const updateGroup = (id: number, group: Partial<Group>) => {
    setGroups(groups.map((g) => (g.id === id ? { ...g, ...group } : g)))
  }

  const getStudentsByGroup = (groupId: number) => {
    return students.filter((s) => s.groupId === groupId)
  }

  const getGroupById = (id: number) => {
    return groups.find((g) => g.id === id)
  }

  const getStudentById = (id: number) => {
    return students.find((s) => s.id === id)
  }

  return (
    <DataContext.Provider
      value={{
        students,
        groups,
        addStudent,
        updateStudent,
        addGroup,
        updateGroup,
        getStudentsByGroup,
        getGroupById,
        getStudentById,
      }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (context === undefined) {
    throw new Error("useData must be used within a DataProvider")
  }
  return context
}
