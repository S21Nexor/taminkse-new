"use client"

import { cn } from "@/lib/utils"
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  BarChart3,
  Settings,
  Bell,
  FileText,
  MessageSquare,
  Calendar,
  ChevronLeft,
  LogOut,
} from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"

const menuItems = [
  { icon: LayoutDashboard, label: "الرئيسية", href: "/" },
  { icon: Users, label: "المستخدمين", href: "/users" },
  { icon: ShoppingCart, label: "الطلبات", href: "/orders" },
  { icon: BarChart3, label: "التحليلات", href: "/analytics" },
  { icon: FileText, label: "التقارير", href: "/reports" },
  { icon: MessageSquare, label: "الرسائل", href: "/messages", badge: 5 },
  { icon: Calendar, label: "التقويم", href: "/calendar" },
  { icon: Bell, label: "الإشعارات", href: "/notifications", badge: 12 },
  { icon: Settings, label: "الإعدادات", href: "/settings" },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  const handleSignOut = () => {
    localStorage.removeItem("isLoggedIn")
    window.location.href = "/login"
  }

  return (
    <aside
      className={cn(
        "h-screen bg-sidebar border-l border-sidebar-border flex flex-col transition-all duration-300 sticky top-0",
        collapsed ? "w-20" : "w-64"
      )}
    >
      <div className="p-6 border-b border-sidebar-border flex items-center justify-between">
        {!collapsed && (
          <h1 className="text-xl font-bold text-sidebar-foreground">
            لوحة التحكم
          </h1>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors"
        >
          <ChevronLeft
            className={cn(
              "h-5 w-5 text-sidebar-foreground transition-transform",
              collapsed && "rotate-180"
            )}
          />
        </button>
      </div>

      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors relative",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent"
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="bg-destructive text-destructive-foreground text-xs px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
              {collapsed && item.badge && (
                <span className="absolute top-1 left-1 bg-destructive w-2 h-2 rounded-full" />
              )}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <div
          className={cn(
            "flex items-center gap-3",
            collapsed && "justify-center"
          )}
        >
          <div className="w-10 h-10 rounded-full bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold shrink-0">
            أ
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-sidebar-foreground truncate">
                أحمد محمد
              </p>
              <p className="text-xs text-muted-foreground truncate">
                admin@test.com
              </p>
            </div>
          )}
          {!collapsed && (
            <button 
              onClick={handleSignOut}
              className="p-2 rounded-lg hover:bg-sidebar-accent transition-colors"
              title="تسجيل الخروج"
            >
              <LogOut className="h-4 w-4 text-sidebar-foreground" />
            </button>
          )}
        </div>
      </div>
    </aside>
  )
}
