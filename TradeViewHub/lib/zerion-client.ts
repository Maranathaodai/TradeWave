/**
 * Zerion API Client
 * Handles all interactions with the Zerion API for wallet data, portfolios, and transactions
 */

const ZERION_API_BASE = "https://api.zerion.io/v1"

interface ZerionRequestOptions {
  method?: "GET" | "POST"
  body?: any
}

/**
 * Makes authenticated requests to the Zerion API
 */
async function zerionFetch(endpoint: string, options: ZerionRequestOptions = {}) {
  const apiKey = process.env.ZERION_API_KEY

  if (!apiKey) {
    throw new Error("ZERION_API_KEY environment variable is not set")
  }

  // Create Basic Auth header: base64(apiKey:)
  const authString = Buffer.from(`${apiKey}:`).toString("base64")

  const response = await fetch(`${ZERION_API_BASE}${endpoint}`, {
    method: options.method || "GET",
    headers: {
      Authorization: `Basic ${authString}`,
      "Content-Type": "application/json",
    },
    body: options.body ? JSON.stringify(options.body) : undefined,
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Zerion API error: ${response.status} - ${error}`)
  }

  return response.json()
}

/**
 * Get wallet portfolio data including total value and asset breakdown
 */
export async function getWalletPortfolio(address: string) {
  return zerionFetch(`/wallets/${address}/portfolio?currency=usd`)
}

/**
 * Get wallet transaction history
 */
export async function getWalletTransactions(address: string, limit = 50) {
  return zerionFetch(`/wallets/${address}/transactions?page[size]=${limit}`)
}

/**
 * Get wallet positions (DeFi, staking, etc.)
 */
export async function getWalletPositions(address: string) {
  return zerionFetch(`/wallets/${address}/positions?currency=usd`)
}

/**
 * Get fungible token metadata
 */
export async function getFungibleInfo(fungibleId: string) {
  return zerionFetch(`/fungibles/${fungibleId}`)
}

/**
 * Get supported chains
 */
export async function getSupportedChains() {
  return zerionFetch("/chains")
}

/**
 * Search for fungible tokens
 */
export async function searchFungibles(query: string) {
  return zerionFetch(`/fungibles?filter[search_query]=${encodeURIComponent(query)}`)
}
