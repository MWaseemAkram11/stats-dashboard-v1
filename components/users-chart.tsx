"use client"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { week: "Week 1", free: 400, premium: 240 },
  { week: "Week 2", free: 520, premium: 290 },
  { week: "Week 3", free: 480, premium: 320 },
  { week: "Week 4", free: 610, premium: 390 },
  { week: "Week 5", free: 730, premium: 450 },
]

export function UsersChart() {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-foreground">User Growth</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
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
            <Bar dataKey="free" fill="hsl(var(--color-primary))" radius={[8, 8, 0, 0]} />
            <Bar dataKey="premium" fill="hsl(var(--color-accent))" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
