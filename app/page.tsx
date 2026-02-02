import React from "react"
import { SidebarProvider, SidebarInset } from "../components/ui/sidebar"
import { AppSidebar } from "../components/app-sidebar"
import { DashboardHeader } from "../components/dashboard-header"
import { PerformanceCards } from "../components/performance-cards"
import { CumulativePnLChart } from "../components/cumulative-pnl-chart"
import { UnderwaterDrawdownChart } from "../components/underwater-drawdown-chart"
import { StatsGrid } from "../components/stats-grid"
import { TradeJournalTable } from "../components/trade-journal-table"

export default function Dashboard() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-background">
        <DashboardHeader />
        <main className="flex-1 overflow-auto p-6">
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
              <p className="text-muted-foreground">
                Trading performance and analytics (Solana chain data)
              </p>
            </div>

            <PerformanceCards />

            <CumulativePnLChart />

            <UnderwaterDrawdownChart />

            <StatsGrid />

            <TradeJournalTable />
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
