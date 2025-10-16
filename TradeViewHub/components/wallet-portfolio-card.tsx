"use client"

import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { useWalletPortfolio } from "@/lib/use-wallet-data"
import { TrendingUp, TrendingDown, Wallet } from "lucide-react"

interface WalletPortfolioCardProps {
  address: string
  name?: string
}

export function WalletPortfolioCard({ address, name }: WalletPortfolioCardProps) {
  const { portfolio, isLoading, isError } = useWalletPortfolio(address)

  if (isLoading) {
    return (
      <Card className="bg-card border-border p-6">
        <div className="space-y-4">
          <Skeleton className="h-4 w-32" />
          <Skeleton className="h-8 w-48" />
          <Skeleton className="h-4 w-24" />
        </div>
      </Card>
    )
  }

  if (isError || !portfolio) {
    return (
      <Card className="bg-card border-border p-6">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Wallet className="h-4 w-4" />
          <p className="text-sm">Unable to load portfolio data</p>
        </div>
      </Card>
    )
  }

  const totalValue = portfolio.data?.attributes?.total?.value || 0
  const change24h = portfolio.data?.attributes?.changes?.percent_1d || 0
  const isPositive = change24h >= 0

  return (
    <Card className="bg-card border-border p-6 hover:border-primary/50 transition-colors">
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">{name || "Wallet"}</p>
            <p className="text-xs text-muted-foreground font-mono mt-1">
              {address.slice(0, 6)}...{address.slice(-4)}
            </p>
          </div>
          <Wallet className="h-5 w-5 text-muted-foreground" />
        </div>

        <div>
          <p className="text-3xl font-bold">
            ${totalValue.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
          <div className="flex items-center gap-2 mt-2">
            {isPositive ? (
              <TrendingUp className="h-4 w-4 text-success" />
            ) : (
              <TrendingDown className="h-4 w-4 text-destructive" />
            )}
            <span className={`text-sm font-medium ${isPositive ? "text-success" : "text-destructive"}`}>
              {isPositive ? "+" : ""}
              {change24h.toFixed(2)}%
            </span>
            <span className="text-sm text-muted-foreground">24h</span>
          </div>
        </div>
      </div>
    </Card>
  )
}
