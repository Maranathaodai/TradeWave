import { type NextRequest, NextResponse } from "next/server"
import { getWalletPortfolio } from "@/lib/zerion-client"

export async function GET(request: NextRequest, { params }: { params: Promise<{ address: string }> }) {
  try {
    const { address } = await params

    if (!address) {
      return NextResponse.json({ error: "Wallet address is required" }, { status: 400 })
    }

    const portfolio = await getWalletPortfolio(address)
    return NextResponse.json(portfolio)
  } catch (error) {
    console.error("[v0] Portfolio API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch portfolio" },
      { status: 500 },
    )
  }
}
