"use client"

import { Layout } from "@/components/layout"
import { StatCard } from "@/components/stat-card"
import { PnLChart } from "@/components/pnl-chart"
import { RealTimeTransactions } from "@/components/real-time-transactions"
import { mockWallets } from "@/lib/mock-data"
import { useWalletPortfolio } from "@/lib/use-wallet-data"
import { Wallet, TrendingUp, PieChart, Activity } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"

export default function DashboardPage() {
  const wallet = mockWallets[0]
  const { portfolio, isLoading } = useWalletPortfolio(wallet.address)

  const portfolioData = portfolio?.data?.attributes
  const totalValue = portfolioData?.total?.value || wallet.totalValue
  const change24h = portfolioData?.changes?.percent_1d || wallet.pnlPercentage
  const positions = portfolioData?.positions || []

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="mt-1 text-muted-foreground">
            Viewing wallet: <span className="font-mono">{wallet.ens || wallet.address}</span>
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {isLoading ? (
            <>
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-lg border border-border bg-card p-6">
                  <Skeleton className="h-4 w-24 mb-2" />
                  <Skeleton className="h-8 w-32" />
                </div>
              ))}
            </>
          ) : (
            <>
              <StatCard
                label="Total Balance"
                value={`$${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                icon={<Wallet className="h-5 w-5" />}
              />
              <StatCard
                label="24h PnL"
                value={`${change24h >= 0 ? "+" : ""}${change24h.toFixed(2)}%`}
                change={change24h}
                icon={<TrendingUp className="h-5 w-5" />}
              />
              <StatCard
                label="Total Assets"
                value={positions.length > 0 ? positions.length.toString() : wallet.assets.length.toString()}
                icon={<PieChart className="h-5 w-5" />}
              />
              <StatCard
                label="Followers"
                value={wallet.followers.toLocaleString()}
                icon={<Activity className="h-5 w-5" />}
              />
            </>
          )}
        </div>

        {/* Chart */}
        <PnLChart />

        {/* Assets Table */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Top Assets</h3>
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
                {isLoading
                  ? [...Array(5)].map((_, i) => (
                      <tr key={i}>
                        <td className="py-4">
                          <Skeleton className="h-10 w-32" />
                        </td>
                        <td className="py-4">
                          <Skeleton className="h-4 w-24" />
                        </td>
                        <td className="py-4">
                          <Skeleton className="h-4 w-16" />
                        </td>
                        <td className="py-4">
                          <Skeleton className="h-4 w-16" />
                        </td>
                      </tr>
                    ))
                  : positions.length > 0
                    ? positions.slice(0, 10).map((position: any) => {
                        const fungible = position.attributes?.fungible_info
                        const quantity = position.attributes?.quantity?.float || 0
                        const value = position.attributes?.value || 0
                        const price = position.attributes?.price || 0
                        const changes = position.attributes?.changes
                        const change24h = changes?.percent_1d || 0

                        return (
                          <tr key={position.id} className="text-sm">
                            <td className="py-4">
                              <div className="flex items-center gap-3">
                                {fungible?.icon?.url ? (
                                  <img
                                    src={fungible.icon.url || "/placeholder.svg"}
                                    alt={fungible.symbol}
                                    className="h-8 w-8 rounded-full"
                                  />
                                ) : (
                                  <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">
                                    {fungible?.symbol?.slice(0, 2)}
                                  </div>
                                )}
                                <div>
                                  <p className="font-medium text-foreground">{fungible?.symbol || "Unknown"}</p>
                                  <p className="text-muted-foreground">{fungible?.name || "Unknown Asset"}</p>
                                </div>
                              </div>
                            </td>
                            <td className="py-4 font-medium text-foreground">
                              ${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </td>
                            <td className="py-4 text-muted-foreground">{((value / totalValue) * 100).toFixed(1)}%</td>
                            <td className="py-4">
                              <span
                                className={change24h >= 0 ? "font-medium text-success" : "font-medium text-destructive"}
                              >
                                {change24h >= 0 ? "+" : ""}
                                {change24h.toFixed(2)}%
                              </span>
                            </td>
                          </tr>
                        )
                      })
                    : wallet.assets.map((asset) => (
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
                              className={
                                asset.change24h >= 0 ? "font-medium text-success" : "font-medium text-destructive"
                              }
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

        <RealTimeTransactions address={wallet.address} limit={10} />
      </div>
    </Layout>
  )
}
