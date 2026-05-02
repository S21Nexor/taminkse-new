import { cn } from "@/lib/utils"
import { MoreHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

const orders = [
  {
    id: "#12345",
    customer: "أحمد محمد",
    product: "هاتف ذكي",
    amount: "2,499 ر.س",
    status: "مكتمل",
    statusColor: "bg-accent/20 text-accent",
  },
  {
    id: "#12346",
    customer: "فاطمة علي",
    product: "لابتوب",
    amount: "4,999 ر.س",
    status: "قيد التنفيذ",
    statusColor: "bg-chart-3/20 text-chart-3",
  },
  {
    id: "#12347",
    customer: "يوسف خالد",
    product: "سماعات",
    amount: "349 ر.س",
    status: "ملغي",
    statusColor: "bg-destructive/20 text-destructive",
  },
  {
    id: "#12348",
    customer: "مريم سعيد",
    product: "ساعة ذكية",
    amount: "1,299 ر.س",
    status: "قيد الشحن",
    statusColor: "bg-primary/20 text-primary",
  },
  {
    id: "#12349",
    customer: "عبدالله أحمد",
    product: "جهاز لوحي",
    amount: "1,899 ر.س",
    status: "مكتمل",
    statusColor: "bg-accent/20 text-accent",
  },
]

export function RecentOrders() {
  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">
          أحدث الطلبات
        </h3>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          عرض الكل
        </Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                رقم الطلب
              </th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                العميل
              </th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                المنتج
              </th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                المبلغ
              </th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                الحالة
              </th>
              <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                إجراءات
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-border/50 hover:bg-secondary/30 transition-colors"
              >
                <td className="py-4 px-4 text-sm font-mono text-card-foreground">
                  {order.id}
                </td>
                <td className="py-4 px-4 text-sm text-card-foreground">
                  {order.customer}
                </td>
                <td className="py-4 px-4 text-sm text-muted-foreground">
                  {order.product}
                </td>
                <td className="py-4 px-4 text-sm font-medium text-card-foreground">
                  {order.amount}
                </td>
                <td className="py-4 px-4">
                  <span
                    className={cn(
                      "px-3 py-1 rounded-full text-xs font-medium",
                      order.statusColor
                    )}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="py-4 px-4">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
