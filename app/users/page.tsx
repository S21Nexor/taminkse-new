"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Plus, 
  MoreHorizontal, 
  Mail, 
  Phone,
  Shield,
  User,
  Edit,
  Trash2
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const users = [
  {
    id: 1,
    name: "أحمد محمد",
    email: "ahmed@example.com",
    phone: "+966 50 123 4567",
    role: "مدير",
    status: "نشط",
    avatar: "أ",
    joinDate: "2024-01-15",
  },
  {
    id: 2,
    name: "سارة علي",
    email: "sara@example.com",
    phone: "+966 55 234 5678",
    role: "مشرف",
    status: "نشط",
    avatar: "س",
    joinDate: "2024-02-20",
  },
  {
    id: 3,
    name: "محمد خالد",
    email: "mohammed@example.com",
    phone: "+966 54 345 6789",
    role: "مستخدم",
    status: "نشط",
    avatar: "م",
    joinDate: "2024-03-10",
  },
  {
    id: 4,
    name: "فاطمة أحمد",
    email: "fatima@example.com",
    phone: "+966 56 456 7890",
    role: "مستخدم",
    status: "غير نشط",
    avatar: "ف",
    joinDate: "2024-03-25",
  },
  {
    id: 5,
    name: "عبدالله سعيد",
    email: "abdullah@example.com",
    phone: "+966 50 567 8901",
    role: "مشرف",
    status: "نشط",
    avatar: "ع",
    joinDate: "2024-04-05",
  },
  {
    id: 6,
    name: "نورة فهد",
    email: "noura@example.com",
    phone: "+966 55 678 9012",
    role: "مستخدم",
    status: "نشط",
    avatar: "ن",
    joinDate: "2024-04-18",
  },
]

export default function UsersPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")

  const filteredUsers = users.filter(
    (user) =>
      user.name.includes(searchQuery) ||
      user.email.includes(searchQuery) ||
      user.phone.includes(searchQuery)
  )

  const getRoleColor = (role: string) => {
    switch (role) {
      case "مدير":
        return "bg-primary/20 text-primary"
      case "مشرف":
        return "bg-accent/20 text-accent"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getStatusColor = (status: string) => {
    return status === "نشط"
      ? "bg-green-500/20 text-green-400"
      : "bg-red-500/20 text-red-400"
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div className="flex-1 flex flex-col">
        <Header />

        <main className="flex-1 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">المستخدمين</h1>
              <p className="text-muted-foreground">إدارة جميع المستخدمين في النظام</p>
            </div>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              إضافة مستخدم
            </Button>
          </div>

          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between">
                <CardTitle>قائمة المستخدمين</CardTitle>
                <div className="relative w-64">
                  <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="بحث..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pr-10 bg-secondary border-border"
                  />
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-secondary/50">
                      <th className="text-right p-4 font-medium text-muted-foreground">المستخدم</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">البريد الإلكتروني</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الهاتف</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الدور</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الحالة</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">تاريخ الانضمام</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-medium">
                              {user.avatar}
                            </div>
                            <span className="font-medium text-foreground">{user.name}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Mail className="h-4 w-4" />
                            {user.email}
                          </div>
                        </td>
                        <td className="p-4">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Phone className="h-4 w-4" />
                            <span dir="ltr">{user.phone}</span>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getRoleColor(user.role)}`}>
                            {user.role === "مدير" ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                            {user.role}
                          </span>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-4 text-muted-foreground">
                          {new Date(user.joinDate).toLocaleDateString("ar-SA")}
                        </td>
                        <td className="p-4">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon">
                                <MoreHorizontal className="h-4 w-4" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem className="gap-2">
                                <Edit className="h-4 w-4" />
                                تعديل
                              </DropdownMenuItem>
                              <DropdownMenuItem className="gap-2 text-destructive">
                                <Trash2 className="h-4 w-4" />
                                حذف
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  )
}
