"use client"

import { useMemo } from "react"
import { Layout } from "@/components/layout"
import { WalletCard } from "@/components/wallet-card"
import { mockWallets } from "@/lib/mock-data"
import { useFollowedWallets } from "@/lib/followed-wallets-context"
import { useSearch } from "@/lib/search-context"
import { Compass, TrendingUp, Flame, Sparkles, UserPlus, UserCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export default function ExplorePage() {
  const [filter, setFilter] = useState<"all" | "trending" | "top">("all")
  const { toggleFollow, isFollowing } = useFollowedWallets()
  const { searchQuery } = useSearch()

  const featuredWallet = mockWallets.find((w) => w.ens === "whale.eth")
  const isFeaturedFollowing = featuredWallet ? isFollowing(featuredWallet.address) : false

  const filteredWallets = useMemo(() => {
    let wallets = mockWallets

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      wallets = wallets.filter(
        (w) => w.address.toLowerCase().includes(query) || (w.ens && w.ens.toLowerCase().includes(query)),
      )
    }

    if (filter === "trending") {
      return wallets.filter((w) => w.trending)
    }
    if (filter === "top") {
      return wallets.filter((w) => w.topPerformer)
    }
    return wallets
  }, [filter, searchQuery])

  const walletsWithFollowStatus = useMemo(() => {
    return filteredWallets.map((wallet) => ({
      ...wallet,
      isFollowing: isFollowing(wallet.address),
    }))
  }, [filteredWallets, isFollowing])

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20">
            <Compass className="h-6 w-6 text-accent" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Explore Wallets</h1>
            <p className="mt-1 text-muted-foreground">Discover top-performing wallets to follow</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="gap-2 font-medium"
            size="default"
          >
            <Sparkles className="h-4 w-4" />
            All Wallets
          </Button>
          <Button
            variant={filter === "trending" ? "default" : "outline"}
            onClick={() => setFilter("trending")}
            className="gap-2 font-medium"
            size="default"
          >
            <Flame className="h-4 w-4" />
            Trending
          </Button>
          <Button
            variant={filter === "top" ? "default" : "outline"}
            onClick={() => setFilter("top")}
            className="gap-2 font-medium"
            size="default"
          >
            <TrendingUp className="h-4 w-4" />
            Top Performers
          </Button>
        </div>

        {/* Featured Section */}
        {featuredWallet && (
          <div className="rounded-lg border border-primary/50 bg-primary/5 p-6">
            <div className="flex items-center gap-2 mb-4">
              <Flame className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">Featured Wallet</h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Top performer this week</p>
                <p className="font-mono text-xl font-semibold text-foreground mb-1">{featuredWallet.ens}</p>
                <p className="text-sm text-muted-foreground mb-4">
                  Consistently outperforming the market with strategic DeFi positions
                </p>
                <div className="flex gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">7d PnL</p>
                    <p className="text-lg font-semibold text-success">+{featuredWallet.pnlPercentage.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Portfolio</p>
                    <p className="text-lg font-semibold text-foreground">
                      ${(featuredWallet.totalValue / 1000000).toFixed(1)}M
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Followers</p>
                    <p className="text-lg font-semibold text-foreground">
                      {(featuredWallet.followers / 1000).toFixed(1)}K
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center md:justify-end">
                <Button
                  size="lg"
                  variant={isFeaturedFollowing ? "outline" : "default"}
                  className="w-full md:w-auto gap-2 font-medium"
                  onClick={() => toggleFollow(featuredWallet.address)}
                >
                  {isFeaturedFollowing ? (
                    <>
                      <UserCheck className="h-5 w-5" />
                      Following
                    </>
                  ) : (
                    <>
                      <UserPlus className="h-5 w-5" />
                      Follow Wallet
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Wallet Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {walletsWithFollowStatus.map((wallet) => (
            <WalletCard key={wallet.address} wallet={wallet} onFollowToggle={toggleFollow} />
          ))}
        </div>

        {walletsWithFollowStatus.length === 0 && (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <Compass className="h-12 w-12 text-muted-foreground/50 mb-4" />
            <h3 className="text-lg font-semibold text-foreground mb-2">No wallets found</h3>
            <p className="text-sm text-muted-foreground">
              {searchQuery ? "Try a different search term" : "Try adjusting your filters to see more results"}
            </p>
          </div>
        )}
      </div>
    </Layout>
  )
}
