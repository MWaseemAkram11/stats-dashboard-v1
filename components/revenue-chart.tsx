"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { month: "Jan", revenue: 4000, target: 3500 },
  { month: "Feb", revenue: 5200, target: 4000 },
  { month: "Mar", revenue: 4800, target: 4200 },
  { month: "Apr", revenue: 6100, target: 5000 },
  { month: "May", revenue: 7300, target: 6000 },
  { month: "Jun", revenue: 8200, target: 7000 },
]

export function RevenueChart() {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-foreground">Revenue Trend</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#333" />
            <XAxis stroke="#999" />
            <YAxis stroke="#999" />
            <Tooltip
              contentStyle={{
                backgroundColor: "#1a1a2e",
                border: "1px solid #333",
                borderRadius: "8px",
              }}
            />
            <Legend />
            <Line type="monotone" dataKey="revenue" stroke="hsl(var(--color-primary))" strokeWidth={2} dot={false} />
            <Line
              type="monotone"
              dataKey="target"
              stroke="hsl(var(--color-muted))"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
