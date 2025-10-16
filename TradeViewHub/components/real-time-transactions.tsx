"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { useWalletTransactions } from "@/lib/use-wallet-data"
import { ExternalLink, ArrowUpRight, ArrowDownLeft, RefreshCw } from "lucide-react"
import { useState } from "react"

interface RealTimeTransactionsProps {
  address: string
  limit?: number
}

export function RealTimeTransactions({ address, limit = 10 }: RealTimeTransactionsProps) {
  const { transactions, isLoading, isError, refresh } = useWalletTransactions(address, limit)
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = async () => {
    setIsRefreshing(true)
    await refresh()
    setTimeout(() => setIsRefreshing(false), 500)
  }

  if (isLoading) {
    return (
      <Card className="bg-card border-border p-6">
        <div className="space-y-4">
          <Skeleton className="h-6 w-48" />
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center justify-between py-3">
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      </Card>
    )
  }

  if (isError || !transactions) {
    return (
      <Card className="bg-card border-border p-6">
        <p className="text-sm text-muted-foreground">Unable to load transactions</p>
      </Card>
    )
  }

  const txList = transactions.data || []

  return (
    <Card className="bg-card border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">Recent Transactions</h3>
        <Button variant="ghost" size="sm" onClick={handleRefresh} disabled={isRefreshing} className="gap-2">
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      <div className="space-y-1">
        {txList.length === 0 ? (
          <p className="text-sm text-muted-foreground py-4 text-center">No transactions found</p>
        ) : (
          txList.map((tx: any) => {
            const type = tx.attributes?.operation_type || "unknown"
            const hash = tx.attributes?.hash || ""
            const timestamp = tx.attributes?.mined_at
            const isSend = type === "send" || type === "transfer"

            return (
              <div
                key={tx.id}
                className="flex items-center justify-between py-3 border-b border-border last:border-0 hover:bg-muted/50 transition-colors rounded px-2"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isSend ? "bg-destructive/10" : "bg-success/10"}`}>
                    {isSend ? (
                      <ArrowUpRight className="h-4 w-4 text-destructive" />
                    ) : (
                      <ArrowDownLeft className="h-4 w-4 text-success" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium capitalize">{type.replace("_", " ")}</p>
                    <p className="text-xs text-muted-foreground">
                      {timestamp ? new Date(timestamp * 1000).toLocaleString() : "Unknown time"}
                    </p>
                  </div>
                </div>

                <Button variant="ghost" size="sm" className="gap-2" asChild>
                  <a href={`https://etherscan.io/tx/${hash}`} target="_blank" rel="noopener noreferrer">
                    View
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </Button>
              </div>
            )
          })
        )}
      </div>
    </Card>
  )
}
