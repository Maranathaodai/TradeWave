"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface FollowedWalletsContextType {
  followedAddresses: Set<string>
  toggleFollow: (address: string) => void
  isFollowing: (address: string) => boolean
}

const FollowedWalletsContext = createContext<FollowedWalletsContextType | undefined>(undefined)

export function FollowedWalletsProvider({ children }: { children: ReactNode }) {
  const [followedAddresses, setFollowedAddresses] = useState<Set<string>>(new Set())
  const [isLoaded, setIsLoaded] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("followedWallets")
    if (stored) {
      try {
        const addresses = JSON.parse(stored)
        setFollowedAddresses(new Set(addresses))
      } catch (e) {
        console.error("Failed to load followed wallets:", e)
      }
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage whenever it changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("followedWallets", JSON.stringify(Array.from(followedAddresses)))
    }
  }, [followedAddresses, isLoaded])

  const toggleFollow = (address: string) => {
    setFollowedAddresses((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(address)) {
        newSet.delete(address)
      } else {
        newSet.add(address)
      }
      return newSet
    })
  }

  const isFollowing = (address: string) => {
    return followedAddresses.has(address)
  }

  return (
    <FollowedWalletsContext.Provider value={{ followedAddresses, toggleFollow, isFollowing }}>
      {children}
    </FollowedWalletsContext.Provider>
  )
}

export function useFollowedWallets() {
  const context = useContext(FollowedWalletsContext)
  if (context === undefined) {
    throw new Error("useFollowedWallets must be used within a FollowedWalletsProvider")
  }
  return context
}
