import { Sidebar } from "@/components/dashboard/sidebar"
import { Header } from "@/components/dashboard/header"
import { StatCard } from "@/components/dashboard/stat-card"
import { AnalyticsChart } from "@/components/dashboard/analytics-chart"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { RecentOrders } from "@/components/dashboard/recent-orders"
import { Users, ShoppingCart, DollarSign, TrendingUp } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground">
              مرحباً بك، أحمد
            </h1>
            <p className="text-muted-foreground mt-1">
              إليك ملخص أداء متجرك اليوم
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="إجمالي المستخدمين"
              value="12,458"
              change={12.5}
              icon={Users}
              iconColor="text-primary"
            />
            <StatCard
              title="الطلبات الجديدة"
              value="1,234"
              change={8.2}
              icon={ShoppingCart}
              iconColor="text-accent"
            />
            <StatCard
              title="إجمالي الإيرادات"
              value="45,678 ر.س"
              change={-3.1}
              icon={DollarSign}
              iconColor="text-chart-3"
            />
            <StatCard
              title="معدل التحويل"
              value="3.24%"
              change={15.3}
              icon={TrendingUp}
              iconColor="text-chart-4"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            <div className="lg:col-span-2">
              <AnalyticsChart />
            </div>
            <RecentActivity />
          </div>

          <RecentOrders />
        </main>
      </div>
    </div>
  )
}
