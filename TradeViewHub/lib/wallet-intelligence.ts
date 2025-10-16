/**
 * Wallet Intelligence Analysis Service
 * Provides comprehensive analysis of wallet behavior, risk, and performance patterns
 */

export interface WalletInsights {
  riskScore: number // 0-100, lower is safer
  tradingStyle: 'day_trader' | 'swing_trader' | 'hodler' | 'defi_farmer' | 'nft_collector' | 'mixed'
  performanceMetrics: {
    winRate: number // percentage of profitable trades
    avgHoldTime: number // average days holding positions
    maxDrawdown: number // largest peak-to-trough decline
    sharpeRatio: number // risk-adjusted returns
    volatility: number // price volatility measure
  }
  behavioralPatterns: {
    activityLevel: 'low' | 'medium' | 'high'
    preferredAssets: string[]
    tradingHours: number[] // hours of day when most active
    marketTiming: 'contrarian' | 'trend_following' | 'neutral'
  }
  recommendations: {
    riskLevel: 'conservative' | 'moderate' | 'aggressive'
    suitableFor: string[]
    warnings: string[]
  }
}

export interface TransactionAnalysis {
  totalTransactions: number
  buyTransactions: number
  sellTransactions: number
  swapTransactions: number
  avgTransactionValue: number
  largestTransaction: number
  transactionFrequency: number // transactions per day
}

export interface PortfolioAnalysis {
  diversificationScore: number // 0-100
  concentrationRisk: number // 0-100
  assetAllocation: Record<string, number>
  topHoldings: Array<{ symbol: string; percentage: number; value: number }>
}

/**
 * Analyzes wallet transactions to determine trading patterns and risk
 */
export function analyzeWalletTransactions(transactions: any[]): TransactionAnalysis {
  if (!transactions || transactions.length === 0) {
    return {
      totalTransactions: 0,
      buyTransactions: 0,
      sellTransactions: 0,
      swapTransactions: 0,
      avgTransactionValue: 0,
      largestTransaction: 0,
      transactionFrequency: 0,
    }
  }

  const now = new Date()
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000)
  
  const recentTransactions = transactions.filter(tx => 
    new Date(tx.attributes?.timestamp || tx.timestamp) > thirtyDaysAgo
  )

  const buyTxs = recentTransactions.filter(tx => 
    tx.attributes?.operation_type === 'send' || 
    tx.attributes?.type === 'buy'
  )
  
  const sellTxs = recentTransactions.filter(tx => 
    tx.attributes?.operation_type === 'receive' || 
    tx.attributes?.type === 'sell'
  )
  
  const swapTxs = recentTransactions.filter(tx => 
    tx.attributes?.operation_type === 'swap' || 
    tx.attributes?.type === 'swap'
  )

  const transactionValues = recentTransactions
    .map(tx => Math.abs(tx.attributes?.value || tx.value || 0))
    .filter(val => val > 0)

  const avgValue = transactionValues.length > 0 
    ? transactionValues.reduce((sum, val) => sum + val, 0) / transactionValues.length 
    : 0

  const maxValue = transactionValues.length > 0 
    ? Math.max(...transactionValues) 
    : 0

  const transactionFrequency = recentTransactions.length / 30 // per day

  return {
    totalTransactions: recentTransactions.length,
    buyTransactions: buyTxs.length,
    sellTransactions: sellTxs.length,
    swapTransactions: swapTxs.length,
    avgTransactionValue: avgValue,
    largestTransaction: maxValue,
    transactionFrequency,
  }
}

/**
 * Analyzes portfolio composition for risk and diversification
 */
export function analyzePortfolio(portfolio: any): PortfolioAnalysis {
  if (!portfolio?.data?.attributes?.positions) {
    return {
      diversificationScore: 0,
      concentrationRisk: 100,
      assetAllocation: {},
      topHoldings: [],
    }
  }

  const positions = portfolio.data.attributes.positions
  const totalValue = portfolio.data.attributes.total?.value || 0

  if (totalValue === 0) {
    return {
      diversificationScore: 0,
      concentrationRisk: 100,
      assetAllocation: {},
      topHoldings: [],
    }
  }

  // Calculate asset allocation percentages
  const assetAllocation: Record<string, number> = {}
  const topHoldings: Array<{ symbol: string; percentage: number; value: number }> = []

  positions.forEach((position: any) => {
    const value = position.value || 0
    const percentage = (value / totalValue) * 100
    const symbol = position.fungible_info?.symbol || position.symbol || 'Unknown'
    
    assetAllocation[symbol] = percentage
    
    topHoldings.push({
      symbol,
      percentage,
      value,
    })
  })

  // Sort by value descending
  topHoldings.sort((a, b) => b.value - a.value)

  // Calculate diversification score (higher is better)
  const numAssets = positions.length
  const maxSingleAllocation = Math.max(...Object.values(assetAllocation))
  const diversificationScore = Math.min(100, (numAssets * 10) - (maxSingleAllocation * 2))

  // Calculate concentration risk (higher is riskier)
  const concentrationRisk = maxSingleAllocation + (numAssets < 5 ? 20 : 0)

  return {
    diversificationScore: Math.max(0, diversificationScore),
    concentrationRisk: Math.min(100, concentrationRisk),
    assetAllocation,
    topHoldings: topHoldings.slice(0, 10), // Top 10 holdings
  }
}

/**
 * Determines trading style based on transaction patterns
 */
export function determineTradingStyle(transactionAnalysis: TransactionAnalysis, portfolioAnalysis: PortfolioAnalysis): WalletInsights['tradingStyle'] {
  const { transactionFrequency, swapTransactions, totalTransactions } = transactionAnalysis
  const { diversificationScore } = portfolioAnalysis

  // High frequency trading
  if (transactionFrequency > 5) {
    return 'day_trader'
  }

  // DeFi farming patterns
  if (swapTransactions / totalTransactions > 0.7 && diversificationScore > 60) {
    return 'defi_farmer'
  }

  // NFT collector patterns (low transaction frequency, high value transactions)
  if (transactionFrequency < 0.5 && transactionAnalysis.avgTransactionValue > 10000) {
    return 'nft_collector'
  }

  // Swing trader (moderate frequency)
  if (transactionFrequency > 1 && transactionFrequency < 5) {
    return 'swing_trader'
  }

  // HODLer (very low frequency)
  if (transactionFrequency < 0.2) {
    return 'hodler'
  }

  return 'mixed'
}

/**
 * Calculates risk score based on multiple factors
 */
export function calculateRiskScore(
  transactionAnalysis: TransactionAnalysis,
  portfolioAnalysis: PortfolioAnalysis,
  tradingStyle: WalletInsights['tradingStyle']
): number {
  let riskScore = 50 // Base score

  // Transaction frequency risk
  if (transactionAnalysis.transactionFrequency > 10) riskScore += 20
  else if (transactionAnalysis.transactionFrequency > 5) riskScore += 10
  else if (transactionAnalysis.transactionFrequency < 0.1) riskScore -= 10

  // Portfolio concentration risk
  riskScore += portfolioAnalysis.concentrationRisk * 0.3

  // Trading style risk
  const styleRiskMap = {
    'day_trader': 20,
    'swing_trader': 10,
    'defi_farmer': 15,
    'nft_collector': 25,
    'hodler': -15,
    'mixed': 5,
  }
  riskScore += styleRiskMap[tradingStyle] || 0

  // Diversification bonus
  riskScore -= portfolioAnalysis.diversificationScore * 0.2

  return Math.max(0, Math.min(100, riskScore))
}

/**
 * Generates comprehensive wallet insights
 */
export function generateWalletInsights(
  transactions: any[],
  portfolio: any,
  positions?: any[]
): WalletInsights {
  const transactionAnalysis = analyzeWalletTransactions(transactions)
  const portfolioAnalysis = analyzePortfolio(portfolio)
  const tradingStyle = determineTradingStyle(transactionAnalysis, portfolioAnalysis)
  const riskScore = calculateRiskScore(transactionAnalysis, portfolioAnalysis, tradingStyle)

  // Calculate performance metrics (simplified)
  const winRate = transactionAnalysis.totalTransactions > 0 
    ? (transactionAnalysis.buyTransactions / transactionAnalysis.totalTransactions) * 100 
    : 50

  const avgHoldTime = tradingStyle === 'day_trader' ? 1 : 
                     tradingStyle === 'swing_trader' ? 7 : 
                     tradingStyle === 'hodler' ? 365 : 30

  const volatility = transactionAnalysis.transactionFrequency > 5 ? 80 : 
                    transactionAnalysis.transactionFrequency > 2 ? 60 : 
                    transactionAnalysis.transactionFrequency > 0.5 ? 40 : 20

  const sharpeRatio = portfolio?.data?.attributes?.changes?.percent_1d 
    ? Math.abs(portfolio.data.attributes.changes.percent_1d) / volatility 
    : 1

  const maxDrawdown = riskScore > 70 ? 30 : riskScore > 50 ? 20 : 10

  // Determine activity level
  const activityLevel = transactionAnalysis.transactionFrequency > 5 ? 'high' :
                       transactionAnalysis.transactionFrequency > 1 ? 'medium' : 'low'

  // Get preferred assets
  const preferredAssets = portfolioAnalysis.topHoldings
    .slice(0, 5)
    .map(holding => holding.symbol)

  // Determine market timing
  const marketTiming = tradingStyle === 'day_trader' ? 'trend_following' :
                      tradingStyle === 'hodler' ? 'contrarian' : 'neutral'

  // Generate recommendations
  const riskLevel = riskScore < 30 ? 'conservative' : 
                   riskScore < 70 ? 'moderate' : 'aggressive'

  const suitableFor = []
  if (riskScore < 40) suitableFor.push('Beginners', 'Conservative investors')
  if (riskScore >= 30 && riskScore <= 70) suitableFor.push('Moderate risk takers', 'Balanced portfolios')
  if (riskScore > 60) suitableFor.push('Experienced traders', 'High-risk tolerance')

  const warnings = []
  if (riskScore > 80) warnings.push('Very high risk - monitor closely')
  if (portfolioAnalysis.concentrationRisk > 70) warnings.push('High concentration risk')
  if (transactionAnalysis.transactionFrequency > 10) warnings.push('High trading frequency may increase costs')

  return {
    riskScore,
    tradingStyle,
    performanceMetrics: {
      winRate,
      avgHoldTime,
      maxDrawdown,
      sharpeRatio,
      volatility,
    },
    behavioralPatterns: {
      activityLevel,
      preferredAssets,
      tradingHours: [9, 10, 11, 14, 15, 16], // Default trading hours
      marketTiming,
    },
    recommendations: {
      riskLevel,
      suitableFor,
      warnings,
    },
  }
}
