"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { ExternalLink } from "lucide-react"
import type { Notification } from "@/lib/mock-data"

interface NotificationDetailDialogProps {
  notification: Notification | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onMarkAsRead: (id: string) => void
}

export function NotificationDetailDialog({
  notification,
  open,
  onOpenChange,
  onMarkAsRead,
}: NotificationDetailDialogProps) {
  if (!notification) return null

  const formatFullTime = (date: Date) => {
    return date.toLocaleString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "transaction":
        return "text-primary"
      case "alert":
        return "text-warning"
      case "follow":
        return "text-success"
      default:
        return "text-foreground"
    }
  }

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "transaction":
        return "Transaction Alert"
      case "alert":
        return "System Alert"
      case "follow":
        return "Follow Update"
      default:
        return "Notification"
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl">{notification.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className={`text-sm font-medium ${getTypeColor(notification.type)}`}>
              {getTypeLabel(notification.type)}
            </span>
            <span className="text-xs text-muted-foreground">•</span>
            <span className="text-xs text-muted-foreground">{formatFullTime(notification.timestamp)}</span>
          </div>

          <div className="rounded-lg bg-muted/50 p-4">
            <p className="text-sm leading-relaxed text-foreground">{notification.message}</p>
          </div>

          {notification.type === "transaction" && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold text-foreground">Transaction Details</h4>
              <div className="rounded-lg border border-border bg-card p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Wallet</span>
                  <span className="font-mono text-foreground">
                    {notification.title.includes("vitalik") ? "vitalik.eth" : "0x1234...5678"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Type</span>
                  <span className="text-foreground">{notification.message.includes("bought") ? "Buy" : "Sell"}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-success">Confirmed</span>
                </div>
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            {!notification.read && (
              <Button
                variant="outline"
                className="flex-1 bg-transparent"
                onClick={() => {
                  onMarkAsRead(notification.id)
                  onOpenChange(false)
                }}
              >
                Mark as Read
              </Button>
            )}
            <Button variant="default" className="flex-1 gap-2">
              <ExternalLink className="h-4 w-4" />
              View Details
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
