"use client"

import { useMemo } from "react"
import { Layout } from "@/components/layout"
import { WalletPortfolioCard } from "@/components/wallet-portfolio-card"
import { mockWallets } from "@/lib/mock-data"
import { useFollowedWallets } from "@/lib/followed-wallets-context"
import { Users } from "lucide-react"

export default function FollowPage() {
  const { followedAddresses, toggleFollow, isFollowing } = useFollowedWallets()

  const followedWallets = useMemo(() => {
    return mockWallets
      .filter((wallet) => followedAddresses.has(wallet.address))
      .map((wallet) => ({
        ...wallet,
        isFollowing: true,
      }))
  }, [followedAddresses])

  const stats = useMemo(() => {
    const totalValue = followedWallets.reduce((sum, w) => sum + w.totalValue, 0)
    const avgPnl =
      followedWallets.length > 0
        ? followedWallets.reduce((sum, w) => sum + w.pnlPercentage, 0) / followedWallets.length
        : 0

    return {
      count: followedWallets.length,
      avgPnl,
      totalValue,
    }
  }, [followedWallets])

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/20">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Followed Wallets</h1>
            <p className="mt-1 text-muted-foreground">Track performance of wallets you follow</p>
          </div>
        </div>

        {/* Stats */}
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm font-medium text-muted-foreground">Total Followed</p>
            <p className="mt-2 text-3xl font-semibold text-foreground">{stats.count}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm font-medium text-muted-foreground">Avg 24h PnL</p>
            <p className="mt-2 text-3xl font-semibold text-success">
              {stats.avgPnl >= 0 ? "+" : ""}
              {stats.avgPnl.toFixed(2)}%
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-6">
            <p className="text-sm font-medium text-muted-foreground">Combined Value</p>
            <p className="mt-2 text-3xl font-semibold text-foreground">${(stats.totalValue / 1000000).toFixed(1)}M</p>
          </div>
        </div>

        {followedWallets.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {followedWallets.map((wallet) => (
              <WalletPortfolioCard
                key={wallet.address}
                address={wallet.address}
                name={wallet.ens || `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-lg border border-border bg-card p-12 text-center">
            <Users className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold text-foreground">No followed wallets</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Start following wallets from the Explore page to track their performance
            </p>
          </div>
        )}
      </div>
    </Layout>
  )
}
