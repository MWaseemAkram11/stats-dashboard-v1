"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const products = [
  { id: 1, name: "Premium Plan", sales: 1240, revenue: "$18,600" },
  { id: 2, name: "Enterprise Plan", sales: 892, revenue: "$44,600" },
  { id: 3, name: "Starter Plan", sales: 2150, revenue: "$21,500" },
  { id: 4, name: "Add-on Module", sales: 645, revenue: "$12,900" },
]

export function TopProducts() {
  return (
    <Card className="bg-card">
      <CardHeader>
        <CardTitle className="text-foreground">Top Products</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {products.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between pb-4 border-b border-border last:border-0"
            >
              <div className="flex-1">
                <p className="font-medium text-foreground">{product.name}</p>
                <div className="flex items-center gap-4 mt-2">
                  <div className="flex-1 bg-input rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-primary to-accent h-full"
                      style={{ width: `${(product.sales / 2500) * 100}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{product.sales} sales</span>
                </div>
              </div>
              <div className="text-right ml-4">
                <p className="font-medium text-foreground">{product.revenue}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
