"use client"

import { TrendingUp, TrendingDown } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const metrics = [
  {
    title: "Total Revenue",
    value: "$45,231.89",
    change: "+20.1%",
    trend: "up",
    icon: "💰",
  },
  {
    title: "Total Users",
    value: "8,234",
    change: "+15.3%",
    trend: "up",
    icon: "👥",
  },
  {
    title: "Active Subscriptions",
    value: "3,241",
    change: "+8.2%",
    trend: "up",
    icon: "✨",
  },
  {
    title: "Conversion Rate",
    value: "24.5%",
    change: "-3.2%",
    trend: "down",
    icon: "📊",
  },
]

export function MetricsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <Card key={index} className="bg-card hover:bg-card/80 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{metric.title}</CardTitle>
            <span className="text-2xl">{metric.icon}</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{metric.value}</div>
            <div
              className={`flex items-center gap-1 mt-2 text-sm font-medium ${
                metric.trend === "up" ? "text-green-500" : "text-red-500"
              }`}
            >
              {metric.trend === "up" ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
              {metric.change}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
