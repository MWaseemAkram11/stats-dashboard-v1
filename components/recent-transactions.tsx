"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const transactions = [
  { id: 1, customer: "Alex Johnson", amount: "$1,299", status: "completed", date: "2025-12-02" },
  { id: 2, customer: "Sarah Smith", amount: "$899", status: "pending", date: "2025-12-02" },
  { id: 3, customer: "Mike Chen", amount: "$2,199", status: "completed", date: "2025-12-01" },
  { id: 4, customer: "Emma Wilson", amount: "$599", status: "failed", date: "2025-12-01" },
  { id: 5, customer: "John Davis", amount: "$1,599", status: "completed", date: "2025-11-30" },
]

export function RecentTransactions() {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-foreground">Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center justify-between pb-4 border-b border-border last:border-0"
            >
              <div>
                <p className="font-medium text-foreground">{transaction.customer}</p>
                <p className="text-sm text-muted-foreground">{transaction.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-medium text-foreground">{transaction.amount}</span>
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    transaction.status === "completed"
                      ? "bg-green-500/20 text-green-500"
                      : transaction.status === "pending"
                        ? "bg-yellow-500/20 text-yellow-500"
                        : "bg-red-500/20 text-red-500"
                  }`}
                >
                  {transaction.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
