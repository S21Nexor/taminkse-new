import { cn } from "@/lib/utils"
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  change: number
  icon: LucideIcon
  iconColor?: string
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  iconColor = "text-primary",
}: StatCardProps) {
  const isPositive = change >= 0

  return (
    <div className="bg-card rounded-xl border border-border p-6 hover:border-primary/50 transition-colors">
      <div className="flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-3xl font-bold text-card-foreground">{value}</p>
          <div
            className={cn(
              "flex items-center gap-1 text-sm",
              isPositive ? "text-accent" : "text-destructive"
            )}
          >
            {isPositive ? (
              <TrendingUp className="h-4 w-4" />
            ) : (
              <TrendingDown className="h-4 w-4" />
            )}
            <span>
              {isPositive ? "+" : ""}
              {change}%
            </span>
            <span className="text-muted-foreground">من الشهر الماضي</span>
          </div>
        </div>
        <div
          className={cn(
            "p-3 rounded-xl bg-secondary",
            iconColor
          )}
        >
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  )
}
