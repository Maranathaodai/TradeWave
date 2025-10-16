import { type NextRequest, NextResponse } from "next/server"
import { getWalletPortfolio, getWalletTransactions, getWalletPositions } from "@/lib/zerion-client"
import { generateWalletInsights } from "@/lib/wallet-intelligence"
import { mockWallets } from "@/lib/mock-data"

export async function GET(request: NextRequest, { params }: { params: Promise<{ address: string }> }) {
  try {
    const { address } = await params

    if (!address) {
      return NextResponse.json({ error: "Wallet address is required" }, { status: 400 })
    }

    // Check if we have mock data for this wallet
    const mockWallet = mockWallets.find(w => w.address === address)
    
    if (mockWallet) {
      // Generate insights from mock data
      const mockTransactions = mockWallet.transactions.map(tx => ({
        attributes: {
          operation_type: tx.type === 'swap' ? 'swap' : tx.type === 'receive' ? 'receive' : 'send',
          timestamp: tx.timestamp.toISOString(),
          value: parseFloat(tx.amount.replace(/,/g, '')) * 1000, // Convert to USD value
        }
      }))

      const mockPortfolio = {
        data: {
          attributes: {
            total: { value: mockWallet.totalValue },
            changes: { percent_1d: mockWallet.pnlPercentage },
            positions: mockWallet.assets.map(asset => ({
              value: asset.value,
              fungible_info: { symbol: asset.symbol },
              symbol: asset.symbol
            }))
          }
        }
      }

      const insights = generateWalletInsights(mockTransactions, mockPortfolio, [])

      return NextResponse.json({
        address,
        insights,
        dataQuality: {
          hasPortfolio: true,
          hasTransactions: true,
          hasPositions: true,
          transactionCount: mockTransactions.length,
          isMockData: true,
        },
      })
    }

    // Try to fetch real data from Zerion API
    try {
      const [portfolio, transactions, positions] = await Promise.all([
        getWalletPortfolio(address).catch(() => null),
        getWalletTransactions(address, 100).catch(() => []),
        getWalletPositions(address).catch(() => null),
      ])

      // Generate insights from the real data
      const insights = generateWalletInsights(
        transactions?.data || [],
        portfolio,
        positions?.data || []
      )

      return NextResponse.json({
        address,
        insights,
        dataQuality: {
          hasPortfolio: !!portfolio,
          hasTransactions: (transactions?.data?.length || 0) > 0,
          hasPositions: !!positions,
          transactionCount: transactions?.data?.length || 0,
          isMockData: false,
        },
      })
    } catch (apiError) {
      // If API fails, return basic insights
      return NextResponse.json({
        address,
        insights: {
          riskScore: 50,
          tradingStyle: 'mixed' as const,
          performanceMetrics: {
            winRate: 50,
            avgHoldTime: 30,
            maxDrawdown: 20,
            sharpeRatio: 1.0,
            volatility: 50,
          },
          behavioralPatterns: {
            activityLevel: 'medium' as const,
            preferredAssets: ['ETH', 'USDC'],
            tradingHours: [9, 10, 11, 14, 15, 16],
            marketTiming: 'neutral' as const,
          },
          recommendations: {
            riskLevel: 'moderate' as const,
            suitableFor: ['Moderate risk takers', 'Balanced portfolios'],
            warnings: ['Limited data available - insights may not be accurate'],
          },
        },
        dataQuality: {
          hasPortfolio: false,
          hasTransactions: false,
          hasPositions: false,
          transactionCount: 0,
          isMockData: false,
          error: 'API unavailable',
        },
      })
    }
  } catch (error) {
    console.error("[v0] Wallet Insights API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to generate wallet insights" },
      { status: 500 },
    )
  }
}
