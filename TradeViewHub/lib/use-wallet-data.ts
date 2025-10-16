import useSWR from "swr"
import type { WalletInsights } from "./wallet-intelligence"

const fetcher = (url: string) => fetch(url).then((res) => res.json())

/**
 * Hook to fetch wallet portfolio data with automatic revalidation
 */
export function useWalletPortfolio(address: string | null) {
  const { data, error, isLoading, mutate } = useSWR(address ? `/api/wallet/${address}/portfolio` : null, fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true,
  })

  return {
    portfolio: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}

/**
 * Hook to fetch wallet transactions with automatic revalidation
 */
export function useWalletTransactions(address: string | null, limit = 50) {
  const { data, error, isLoading, mutate } = useSWR(
    address ? `/api/wallet/${address}/transactions?limit=${limit}` : null,
    fetcher,
    {
      refreshInterval: 60000, // Refresh every 60 seconds
      revalidateOnFocus: true,
    },
  )

  return {
    transactions: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}

/**
 * Hook to fetch wallet positions (DeFi, staking, etc.)
 */
export function useWalletPositions(address: string | null) {
  const { data, error, isLoading, mutate } = useSWR(address ? `/api/wallet/${address}/positions` : null, fetcher, {
    refreshInterval: 30000, // Refresh every 30 seconds
    revalidateOnFocus: true,
  })

  return {
    positions: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}

/**
 * Hook to fetch wallet intelligence insights
 */
export function useWalletInsights(address: string | null) {
  const { data, error, isLoading, mutate } = useSWR(
    address ? `/api/wallet/${address}/insights` : null, 
    fetcher, 
    {
      refreshInterval: 300000, // Refresh every 5 minutes (insights don't change as frequently)
      revalidateOnFocus: true,
    }
  )

  return {
    insights: data,
    isLoading,
    isError: error,
    refresh: mutate,
  }
}
