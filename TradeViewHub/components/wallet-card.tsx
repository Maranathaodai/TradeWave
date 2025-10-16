"use client"

import type { Wallet } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Users, Eye, UserPlus, UserCheck, Shield, Activity } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"
import { useWalletInsights } from "@/lib/use-wallet-data"

interface WalletCardProps {
  wallet: Wallet
  onFollowToggle?: (address: string) => void
}

export function WalletCard({ wallet, onFollowToggle }: WalletCardProps) {
  const isPositive = wallet.pnlPercentage >= 0
  const { insights, isLoading: insightsLoading } = useWalletInsights(wallet.address)

  const getRiskColor = (score: number) => {
    if (score < 30) return "text-green-600"
    if (score < 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getTradingStyleColor = (style: string) => {
    switch (style) {
      case 'day_trader': return "bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      case 'swing_trader': return "bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300"
      case 'hodler': return "bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300"
      case 'defi_farmer': return "bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300"
      case 'nft_collector': return "bg-pink-100 text-pink-800 dark:bg-pink-900/20 dark:text-pink-300"
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-300"
    }
  }

  const formatTradingStyle = (style: string) => {
    return style.split('_').map(word => 
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ')
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg">
      <div className="mb-4 flex items-start justify-between">
        <div className="min-w-0 flex-1">
          <h3 className="font-mono text-lg font-semibold text-foreground truncate">
            {wallet.ens || `${wallet.address.slice(0, 6)}...${wallet.address.slice(-4)}`}
          </h3>
          {wallet.ens && (
            <p className="mt-1 font-mono text-xs text-muted-foreground truncate">
              {wallet.address.slice(0, 10)}...{wallet.address.slice(-8)}
            </p>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-muted-foreground">
          <Users className="h-3.5 w-3.5" />
          <span className="text-xs font-medium">{wallet.followers.toLocaleString()}</span>
        </div>
      </div>

      {/* Trading Style Badge */}
      {insights?.insights && !insightsLoading ? (
        <div className="mb-3">
          <div className="text-xs text-green-600 font-bold mb-1">DEBUG: Insights loaded!</div>
          <Badge 
            variant="outline" 
            className={cn("gap-1 text-xs", getTradingStyleColor(insights.insights.tradingStyle))}
          >
            <Activity className="h-3 w-3" />
            {formatTradingStyle(insights.insights.tradingStyle)}
          </Badge>
        </div>
      ) : insightsLoading ? (
        <div className="mb-3">
          <div className="text-xs text-blue-600 font-bold">DEBUG: Loading insights...</div>
        </div>
      ) : (
        <div className="mb-3">
          <div className="text-xs text-red-600 font-bold">DEBUG: No insights data</div>
        </div>
      )}

      <div className="mb-5 space-y-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Total Value</p>
          <p className="mt-1 text-2xl font-bold text-foreground">${wallet.totalValue.toLocaleString()}</p>
        </div>
        <div className="flex items-center gap-2">
          {isPositive ? (
            <TrendingUp className="h-4 w-4 text-success" />
          ) : (
            <TrendingDown className="h-4 w-4 text-destructive" />
          )}
          <span className={cn("text-sm font-semibold", isPositive ? "text-success" : "text-destructive")}>
            {isPositive ? "+" : ""}${Math.abs(wallet.pnl24h).toLocaleString()} ({isPositive ? "+" : ""}
            {wallet.pnlPercentage.toFixed(2)}%)
          </span>
          <span className="text-xs text-muted-foreground">24h</span>
        </div>

        {/* Risk Score */}
        {insights?.insights && !insightsLoading ? (
          <div className="flex items-center gap-2">
            <Shield className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">Risk:</span>
            <span className={cn("text-xs font-semibold", getRiskColor(insights.insights.riskScore))}>
              {insights.insights.riskScore.toFixed(0)}/100
            </span>
            <span className="text-xs text-green-600 font-bold">✓</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-red-600 font-bold">DEBUG: No risk score</span>
          </div>
        )}
      </div>

      <div className="flex gap-2">
        <Button asChild variant="default" size="default" className="flex-1 gap-2 font-medium">
          <Link href={`/dashboard/${wallet.address}`}>
            <Eye className="h-4 w-4" />
            View
          </Link>
        </Button>
        {onFollowToggle && (
          <Button
            variant={wallet.isFollowing ? "outline" : "default"}
            size="default"
            className="gap-2 font-medium"
            onClick={() => onFollowToggle(wallet.address)}
          >
            {wallet.isFollowing ? (
              <>
                <UserCheck className="h-4 w-4" />
                Following
              </>
            ) : (
              <>
                <UserPlus className="h-4 w-4" />
                Follow
              </>
            )}
          </Button>
        )}
      </div>
    </div>
  )
}
