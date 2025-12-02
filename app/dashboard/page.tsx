"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { MetricsCards } from "@/components/metrics-cards"
import { RevenueChart } from "@/components/revenue-chart"
import { UsersChart } from "@/components/users-chart"
import { RecentTransactions } from "@/components/recent-transactions"
import { TopProducts } from "@/components/top-products"

export default function DashboardPage() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto">
          <div className="p-8 space-y-8">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground mt-2">Welcome back! Here's your business overview.</p>
            </div>

            <MetricsCards />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RevenueChart />
              <UsersChart />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <RecentTransactions />
              <TopProducts />
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
