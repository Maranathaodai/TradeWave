"use client"

import { Layout } from "@/components/layout"
import { StatCard } from "@/components/stat-card"
import { PnLChart } from "@/components/pnl-chart"
import { TransactionList } from "@/components/transaction-list"
import { WalletIntelligence } from "@/components/wallet-intelligence"
import { mockWallets } from "@/lib/mock-data"
import { useWalletInsights } from "@/lib/use-wallet-data"
import { Wallet, TrendingUp, PieChart, Activity } from "lucide-react"
import { notFound } from "next/navigation"
import { Skeleton } from "@/components/ui/skeleton"

export default function WalletDashboardPage({ params }: { params: Promise<{ address: string }> }) {
  const { address } = params
  const wallet = mockWallets.find((w) => w.address === address)
  const { insights, isLoading: insightsLoading } = useWalletInsights(address)

  if (!wallet) {
    notFound()
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Wallet Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Viewing: <span className="font-mono">{wallet.ens || wallet.address}</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Balance"
            value={`$${wallet.totalValue.toLocaleString()}`}
            icon={<Wallet className="h-5 w-5" />}
          />
          <StatCard
            label="24h PnL"
            value={`$${Math.abs(wallet.pnl24h).toLocaleString()}`}
            change={wallet.pnlPercentage}
            icon={<TrendingUp className="h-5 w-5" />}
          />
          <StatCard
            label="Total Assets"
            value={wallet.assets.length.toString()}
            icon={<PieChart className="h-5 w-5" />}
          />
          <StatCard
            label="Followers"
            value={wallet.followers.toLocaleString()}
            icon={<Activity className="h-5 w-5" />}
          />
        </div>

        {/* Wallet Intelligence */}
        {insights?.insights && !insightsLoading ? (
          <div className="border-2 border-red-500 p-4">
            <p className="text-red-500 font-bold">DEBUG: Wallet Intelligence Component Should Be Here</p>
            <WalletIntelligence insights={insights.insights} address={address} />
          </div>
        ) : insightsLoading ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-6 w-24" />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Skeleton className="h-48" />
              <Skeleton className="h-48" />
            </div>
            <Skeleton className="h-64" />
          </div>
        ) : (
          <div className="border-2 border-yellow-500 p-4">
            <p className="text-yellow-500 font-bold">DEBUG: No insights data available</p>
            <p>Loading: {insightsLoading ? 'true' : 'false'}</p>
            <p>Has insights: {insights?.insights ? 'true' : 'false'}</p>
          </div>
        )}

        {/* Chart */}
        <PnLChart />

        {/* Assets Table */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Portfolio Holdings</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left text-sm text-muted-foreground">
                  <th className="pb-3 font-medium">Asset</th>
                  <th className="pb-3 font-medium">Value</th>
                  <th className="pb-3 font-medium">Allocation</th>
                  <th className="pb-3 font-medium">24h Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {wallet.assets.map((asset) => (
                  <tr key={asset.symbol} className="text-sm">
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{asset.icon}</span>
                        <div>
                          <p className="font-medium text-foreground">{asset.symbol}</p>
                          <p className="text-muted-foreground">{asset.name}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 font-medium text-foreground">${asset.value.toLocaleString()}</td>
                    <td className="py-4 text-muted-foreground">{asset.allocation.toFixed(1)}%</td>
                    <td className="py-4">
                      <span
                        className={asset.change24h >= 0 ? "font-medium text-success" : "font-medium text-destructive"}
                      >
                        {asset.change24h >= 0 ? "+" : ""}
                        {asset.change24h.toFixed(2)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transactions */}
        <TransactionList transactions={wallet.transactions} />
      </div>
    </Layout>
  )
}
