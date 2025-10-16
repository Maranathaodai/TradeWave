import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"
import { FollowedWalletsProvider } from "@/lib/followed-wallets-context"
import { ThemeProvider } from "@/lib/theme-provider"
import { SearchProvider } from "@/lib/search-context"
import { Suspense } from "react"
import { SplashScreen } from "@/components/splash-screen"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "TradeWave",
  description: "Follow and copy top-performing crypto wallets in real time",
  generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body>
        <SplashScreen />
        <ThemeProvider>
          <FollowedWalletsProvider>
            <Suspense fallback={<div>Loading...</div>}>
              <SearchProvider>{children}</SearchProvider>
            </Suspense>
          </FollowedWalletsProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
