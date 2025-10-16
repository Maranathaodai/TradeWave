"use client"

import { Layout } from "@/components/layout"
import { SettingsIcon, Bell, Shield, Key, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { useTheme } from "@/lib/theme-provider"
import { WalletConnectDialog } from "@/components/wallet-connect-dialog"

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme()

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-muted">
            <SettingsIcon className="h-6 w-6 text-foreground" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings</h1>
            <p className="mt-1 text-muted-foreground">Manage your account and preferences</p>
          </div>
        </div>

        {/* Settings Sections */}
        <div className="space-y-6">
          {/* Notifications */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Notifications</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="wallet-alerts" className="text-base">
                    Wallet Activity Alerts
                  </Label>
                  <p className="text-sm text-muted-foreground">Get notified when followed wallets make trades</p>
                </div>
                <Switch id="wallet-alerts" defaultChecked />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="pnl-alerts" className="text-base">
                    PnL Threshold Alerts
                  </Label>
                  <p className="text-sm text-muted-foreground">Alert when wallets exceed +/- 5% daily change</p>
                </div>
                <Switch id="pnl-alerts" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-digest" className="text-base">
                    Daily Email Digest
                  </Label>
                  <p className="text-sm text-muted-foreground">Receive daily summary of followed wallets</p>
                </div>
                <Switch id="email-digest" defaultChecked />
              </div>
            </div>
          </div>

          {/* API Configuration */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Key className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">API Configuration</h2>
            </div>
            <div className="space-y-4">
              <div>
                <Label htmlFor="api-key">Zerion API Key</Label>
                <div className="mt-2 flex gap-2">
                  <Input id="api-key" type="password" placeholder="Enter your Zerion API key" className="flex-1" />
                  <Button>Save</Button>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Required for real-time wallet data. Get your key from{" "}
                  <a href="https://zerion.io" className="text-primary hover:underline">
                    zerion.io
                  </a>
                </p>
              </div>
            </div>
          </div>

          {/* Appearance */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Appearance</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="dark-mode" className="text-base">
                    Dark Mode
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    {theme === "dark" ? "Currently enabled" : "Currently disabled"}
                  </p>
                </div>
                <Switch id="dark-mode" checked={theme === "dark"} onCheckedChange={toggleTheme} />
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="text-xl font-semibold text-foreground">Security</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="2fa" className="text-base">
                    Two-Factor Authentication
                  </Label>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Button variant="outline">Enable</Button>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-base">Connected Wallet</Label>
                  <p className="text-sm text-muted-foreground">No wallet connected</p>
                </div>
                <WalletConnectDialog trigger={<Button variant="outline">Connect</Button>} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
