"use client"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const data = [
  { name: "يناير", الزيارات: 4000, المبيعات: 2400 },
  { name: "فبراير", الزيارات: 3000, المبيعات: 1398 },
  { name: "مارس", الزيارات: 2000, المبيعات: 9800 },
  { name: "أبريل", الزيارات: 2780, المبيعات: 3908 },
  { name: "مايو", الزيارات: 1890, المبيعات: 4800 },
  { name: "يونيو", الزيارات: 2390, المبيعات: 3800 },
  { name: "يوليو", الزيارات: 3490, المبيعات: 4300 },
]

export function AnalyticsChart() {
  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-card-foreground">
          تحليلات الأداء
        </h3>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">الزيارات</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">المبيعات</span>
          </div>
        </div>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorVisits" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="oklch(0.65 0.2 280)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="oklch(0.65 0.2 280)"
                  stopOpacity={0}
                />
              </linearGradient>
              <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="oklch(0.55 0.18 180)"
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor="oklch(0.55 0.18 180)"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="oklch(0.25 0.01 260)"
              vertical={false}
            />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "oklch(0.6 0 0)", fontSize: 12 }}
              orientation="right"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "oklch(0.15 0.01 260)",
                border: "1px solid oklch(0.25 0.01 260)",
                borderRadius: "8px",
                color: "oklch(0.95 0 0)",
              }}
            />
            <Area
              type="monotone"
              dataKey="الزيارات"
              stroke="oklch(0.65 0.2 280)"
              fillOpacity={1}
              fill="url(#colorVisits)"
              strokeWidth={2}
            />
            <Area
              type="monotone"
              dataKey="المبيعات"
              stroke="oklch(0.55 0.18 180)"
              fillOpacity={1}
              fill="url(#colorSales)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
