"use client"

import { type ReactNode, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, Compass, Settings, Search, Bell, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { mockNotifications, type Notification } from "@/lib/mock-data"
import { WalletConnectDialog } from "@/components/wallet-connect-dialog"
import { NotificationDetailDialog } from "@/components/notification-detail-dialog"
import { useSearch } from "@/lib/search-context"
import { SplashScreen } from "@/components/splash-screen"
import logo from "@/images/trade-logo.png"

interface LayoutProps {
  children: ReactNode
}

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/follow", label: "Followed Wallets", icon: Users },
  { href: "/explore", label: "Explore Wallets", icon: Compass },
  { href: "/settings", label: "Settings", icon: Settings },
]

export function Layout({ children }: LayoutProps) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const { searchQuery, setSearchQuery } = useSearch()
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null)
  const [notificationDialogOpen, setNotificationDialogOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)

  const formatNotificationTime = (date: Date) => {
    const now = new Date()
    const diff = now.getTime() - date.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    if (hours < 1) return "Just now"
    if (hours < 24) return `${hours}h ago`
    const days = Math.floor(hours / 24)
    return `${days}d ago`
  }

  const handleNotificationClick = (notification: Notification) => {
    setSelectedNotification(notification)
    setNotificationDialogOpen(true)
  }

  const handleMarkAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const handleMarkAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <>
      <SplashScreen />
      <div className="flex h-screen bg-background">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transition-transform duration-300 lg:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
            <motion.div layoutId="brand-logo" className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-lg">
              <Image
                src={logo}
                alt="App logo"
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
                priority
              />
            </motion.div>
            <motion.span layoutId="brand-title" className="font-sans text-lg font-semibold text-sidebar-foreground">
              TradeWave
            </motion.span>
          </div>

          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-muted-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-foreground",
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div className="border-t border-sidebar-border p-4">
            <div className="flex items-center gap-3 rounded-lg bg-sidebar-accent/50 px-3 py-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/20">
                <span className="text-xs font-medium text-primary">0x</span>
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="truncate text-xs font-medium text-sidebar-foreground">Not Connected</p>
                <p className="text-xs text-muted-foreground">Connect wallet</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex flex-1 flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b border-border bg-card/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-card/60 lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>

          <div className="flex-1">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search wallet address or ENS..."
                className="pl-9 bg-background border-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
              <div className="flex items-center justify-between border-b border-border px-4 py-3">
                <h3 className="font-semibold text-foreground">Notifications</h3>
                {unreadCount > 0 && <span className="text-xs text-muted-foreground">{unreadCount} unread</span>}
              </div>
              <ScrollArea className="h-[400px]">
                <div className="divide-y divide-border">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={cn(
                        "px-4 py-3 hover:bg-accent/50 transition-colors cursor-pointer",
                        !notification.read && "bg-accent/20",
                      )}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={cn(
                            "flex h-8 w-8 items-center justify-center rounded-full text-lg",
                            notification.type === "transaction" && "bg-primary/20",
                            notification.type === "alert" && "bg-warning/20",
                            notification.type === "follow" && "bg-success/20",
                          )}
                        >
                          {notification.type === "transaction" && "💱"}
                          {notification.type === "alert" && "⚠️"}
                          {notification.type === "follow" && "👤"}
                        </div>
                        <div className="flex-1 space-y-1">
                          <p className="text-sm font-medium text-foreground leading-tight">{notification.title}</p>
                          <p className="text-xs text-muted-foreground leading-relaxed">{notification.message}</p>
                          <p className="text-xs text-muted-foreground">
                            {formatNotificationTime(notification.timestamp)}
                          </p>
                        </div>
                        {!notification.read && <div className="h-2 w-2 rounded-full bg-primary mt-1" />}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <div className="border-t border-border p-2">
                <Button variant="ghost" className="w-full text-sm font-medium" onClick={handleMarkAllAsRead}>
                  Mark all as read
                </Button>
              </div>
            </PopoverContent>
          </Popover>

          <WalletConnectDialog />
        </header>

        <main className="flex-1 overflow-auto p-4 lg:p-6">{children}</main>
      </div>

      <NotificationDetailDialog
        notification={selectedNotification}
        open={notificationDialogOpen}
        onOpenChange={setNotificationDialogOpen}
        onMarkAsRead={handleMarkAsRead}
      />
      </div>
    </>
  )
}
