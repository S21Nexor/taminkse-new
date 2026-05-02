"use client"

import { useState } from "react"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { 
  Search, 
  Filter,
  MoreHorizontal, 
  Eye,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const orders = [
  {
    id: "ORD-001",
    customer: "أحمد محمد",
    products: "آيفون 15 برو",
    total: 4999,
    status: "مكتمل",
    date: "2024-04-28",
    paymentMethod: "بطاقة ائتمان",
  },
  {
    id: "ORD-002",
    customer: "سارة علي",
    products: "ماك بوك برو 14",
    total: 8999,
    status: "قيد التوصيل",
    date: "2024-04-28",
    paymentMethod: "Apple Pay",
  },
  {
    id: "ORD-003",
    customer: "محمد خالد",
    products: "سماعات AirPods Pro",
    total: 999,
    status: "قيد المعالجة",
    date: "2024-04-27",
    paymentMethod: "تحويل بنكي",
  },
  {
    id: "ORD-004",
    customer: "فاطمة أحمد",
    products: "آيباد برو 12.9",
    total: 4499,
    status: "ملغي",
    date: "2024-04-27",
    paymentMethod: "بطاقة ائتمان",
  },
  {
    id: "ORD-005",
    customer: "عبدالله سعيد",
    products: "ساعة Apple Watch",
    total: 1799,
    status: "مكتمل",
    date: "2024-04-26",
    paymentMethod: "الدفع عند الاستلام",
  },
  {
    id: "ORD-006",
    customer: "نورة فهد",
    products: "آيفون 15، كفر حماية",
    total: 3799,
    status: "قيد التوصيل",
    date: "2024-04-26",
    paymentMethod: "بطاقة ائتمان",
  },
  {
    id: "ORD-007",
    customer: "خالد عمر",
    products: "ماك ميني M2",
    total: 2499,
    status: "مكتمل",
    date: "2024-04-25",
    paymentMethod: "Apple Pay",
  },
  {
    id: "ORD-008",
    customer: "مريم سالم",
    products: "شاشة Studio Display",
    total: 7499,
    status: "قيد المعالجة",
    date: "2024-04-25",
    paymentMethod: "تحويل بنكي",
  },
]

export default function OrdersPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("الكل")

  const statuses = ["الكل", "مكتمل", "قيد التوصيل", "قيد المعالجة", "ملغي"]

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.id.includes(searchQuery) ||
      order.customer.includes(searchQuery) ||
      order.products.includes(searchQuery)
    const matchesStatus = statusFilter === "الكل" || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "مكتمل":
        return <CheckCircle className="h-4 w-4" />
      case "قيد التوصيل":
        return <Truck className="h-4 w-4" />
      case "قيد المعالجة":
        return <Clock className="h-4 w-4" />
      case "ملغي":
        return <XCircle className="h-4 w-4" />
      default:
        return <Package className="h-4 w-4" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "مكتمل":
        return "bg-green-500/20 text-green-400"
      case "قيد التوصيل":
        return "bg-blue-500/20 text-blue-400"
      case "قيد المعالجة":
        return "bg-yellow-500/20 text-yellow-400"
      case "ملغي":
        return "bg-red-500/20 text-red-400"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const totalRevenue = filteredOrders
    .filter((o) => o.status !== "ملغي")
    .reduce((sum, o) => sum + o.total, 0)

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
              <h1 className="text-2xl font-bold text-foreground">الطلبات</h1>
              <p className="text-muted-foreground">إدارة ومتابعة جميع الطلبات</p>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <span>إجمالي الإيرادات:</span>
              <span className="text-xl font-bold text-primary">
                {totalRevenue.toLocaleString("ar-SA")} ر.س
              </span>
            </div>
          </div>

          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <div className="flex items-center justify-between flex-wrap gap-4">
                <CardTitle>قائمة الطلبات</CardTitle>
                <div className="flex items-center gap-3">
                  <div className="relative w-64">
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="بحث..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pr-10 bg-secondary border-border"
                    />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="outline" className="gap-2">
                        <Filter className="h-4 w-4" />
                        {statusFilter}
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      {statuses.map((status) => (
                        <DropdownMenuItem
                          key={status}
                          onClick={() => setStatusFilter(status)}
                        >
                          {status}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-secondary/50">
                      <th className="text-right p-4 font-medium text-muted-foreground">رقم الطلب</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">العميل</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">المنتجات</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">المبلغ</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">طريقة الدفع</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الحالة</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">التاريخ</th>
                      <th className="text-right p-4 font-medium text-muted-foreground">الإجراءات</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="border-b border-border hover:bg-secondary/30 transition-colors">
                        <td className="p-4">
                          <span className="font-mono text-primary">{order.id}</span>
                        </td>
                        <td className="p-4 font-medium text-foreground">{order.customer}</td>
                        <td className="p-4 text-muted-foreground max-w-[200px] truncate">
                          {order.products}
                        </td>
                        <td className="p-4 font-medium text-foreground">
                          {order.total.toLocaleString("ar-SA")} ر.س
                        </td>
                        <td className="p-4 text-muted-foreground">{order.paymentMethod}</td>
                        <td className="p-4">
                          <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${getStatusColor(order.status)}`}>
                            {getStatusIcon(order.status)}
                            {order.status}
                          </span>
                        </td>
                        <td className="p-4 text-muted-foreground">
                          {new Date(order.date).toLocaleDateString("ar-SA")}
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
                                <Eye className="h-4 w-4" />
                                عرض التفاصيل
                              </DropdownMenuItem>
                              <DropdownMenuItem className="gap-2">
                                <Truck className="h-4 w-4" />
                                تتبع الشحن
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
