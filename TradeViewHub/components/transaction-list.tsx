import type { Transaction } from "@/lib/mock-data"
import { ArrowUpRight, ArrowDownLeft, Repeat, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface TransactionListProps {
  transactions: Transaction[]
}

export function TransactionList({ transactions }: TransactionListProps) {
  const getIcon = (type: Transaction["type"]) => {
    switch (type) {
      case "swap":
        return <Repeat className="h-4 w-4" />
      case "transfer":
        return <ArrowUpRight className="h-4 w-4" />
      case "receive":
        return <ArrowDownLeft className="h-4 w-4" />
    }
  }

  const getTypeColor = (type: Transaction["type"]) => {
    switch (type) {
      case "swap":
        return "bg-accent/20 text-accent"
      case "transfer":
        return "bg-destructive/20 text-destructive"
      case "receive":
        return "bg-success/20 text-success"
    }
  }

  const formatTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours < 1) return "Just now"
    if (hours < 24) return `${hours}h ago`
    return `${Math.floor(hours / 24)}d ago`
  }

  if (transactions.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-6">
        <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Transactions</h3>
        <p className="text-center text-sm text-muted-foreground py-8">No recent transactions</p>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h3 className="mb-4 text-lg font-semibold text-foreground">Recent Transactions</h3>
      <div className="space-y-3">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center gap-4 rounded-lg bg-secondary/50 p-4 transition-colors hover:bg-secondary/70"
          >
            <div
              className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", getTypeColor(tx.type))}
            >
              {getIcon(tx.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-medium text-foreground capitalize">{tx.type}</p>
                <span className="text-xs text-muted-foreground">{formatTime(tx.timestamp)}</span>
              </div>
              <p className="text-sm text-muted-foreground truncate">
                {tx.type === "swap" ? (
                  <>
                    {tx.amount} {tx.from} → {tx.to}
                  </>
                ) : (
                  <>
                    {tx.amount} {tx.token}
                  </>
                )}
              </p>
            </div>
            <Button variant="ghost" size="sm" className="shrink-0 gap-1.5 text-xs" asChild>
              <a href={`https://etherscan.io/tx/${tx.hash}`} target="_blank" rel="noopener noreferrer">
                View
                <ExternalLink className="h-3 w-3" />
              </a>
            </Button>
          </div>
        ))}
      </div>
    </div>
  )
}
