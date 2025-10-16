"use client"

import type React from "react"

import { useState } from "react"
import { Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

interface WalletConnectDialogProps {
  trigger?: React.ReactNode
  open?: boolean
  onOpenChange?: (open: boolean) => void
}

const walletProviders = [
  { name: "MetaMask", icon: "🦊", description: "Connect using MetaMask browser extension" },
  { name: "WalletConnect", icon: "🔗", description: "Scan QR code with your mobile wallet" },
  { name: "Coinbase Wallet", icon: "🔵", description: "Connect using Coinbase Wallet" },
  { name: "Ledger", icon: "🔐", description: "Connect your Ledger hardware wallet" },
  { name: "Slush", icon: "❄️", description: "Connect using Slush Wallet" },
]

export function WalletConnectDialog({ trigger, open, onOpenChange }: WalletConnectDialogProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleOpenChange = (newOpen: boolean) => {
    setIsOpen(newOpen)
    onOpenChange?.(newOpen)
  }

  const handleConnect = (providerName: string) => {
    console.log(`[v0] Connecting to ${providerName}`)
    handleOpenChange(false)
  }

  return (
    <Dialog open={open ?? isOpen} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        {trigger || (
          <Button className="gap-2 font-medium">
            <Wallet className="h-4 w-4" />
            Connect Wallet
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect Wallet</DialogTitle>
          <DialogDescription>Choose your preferred wallet provider to connect</DialogDescription>
        </DialogHeader>
        <div className="space-y-2 py-4">
          {walletProviders.map((provider) => (
            <button
              key={provider.name}
              onClick={() => handleConnect(provider.name)}
              className="flex w-full items-center gap-4 rounded-lg border border-border bg-card p-4 text-left transition-colors hover:bg-accent/50"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 text-2xl">
                {provider.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-foreground">{provider.name}</p>
                <p className="text-xs text-muted-foreground">{provider.description}</p>
              </div>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
