import { cn } from "@/lib/utils"

const activities = [
  {
    id: 1,
    user: "محمد أحمد",
    action: "أضاف طلب جديد",
    time: "منذ 5 دقائق",
    avatar: "م",
    color: "bg-primary",
  },
  {
    id: 2,
    user: "سارة علي",
    action: "حدّثت المنتج #1234",
    time: "منذ 12 دقيقة",
    avatar: "س",
    color: "bg-accent",
  },
  {
    id: 3,
    user: "خالد يوسف",
    action: "أتم الدفع بنجاح",
    time: "منذ 25 دقيقة",
    avatar: "خ",
    color: "bg-chart-3",
  },
  {
    id: 4,
    user: "نورة محمد",
    action: "سجلت حساب جديد",
    time: "منذ 45 دقيقة",
    avatar: "ن",
    color: "bg-chart-4",
  },
  {
    id: 5,
    user: "عمر سعيد",
    action: "أرسل رسالة دعم",
    time: "منذ ساعة",
    avatar: "ع",
    color: "bg-destructive",
  },
]

export function RecentActivity() {
  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="text-lg font-semibold text-card-foreground mb-6">
        النشاطات الأخيرة
      </h3>
      <div className="space-y-4">
        {activities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
          >
            <div
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center text-white font-medium shrink-0",
                activity.color
              )}
            >
              {activity.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-card-foreground">
                {activity.user}
              </p>
              <p className="text-xs text-muted-foreground">{activity.action}</p>
            </div>
            <span className="text-xs text-muted-foreground whitespace-nowrap">
              {activity.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
