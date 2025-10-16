import { type NextRequest, NextResponse } from "next/server"
import { getWalletTransactions } from "@/lib/zerion-client"

export async function GET(request: NextRequest, { params }: { params: Promise<{ address: string }> }) {
  try {
    const { address } = await params
    const { searchParams } = new URL(request.url)
    const limit = Number.parseInt(searchParams.get("limit") || "50")

    if (!address) {
      return NextResponse.json({ error: "Wallet address is required" }, { status: 400 })
    }

    const transactions = await getWalletTransactions(address, limit)
    return NextResponse.json(transactions)
  } catch (error) {
    console.error("[v0] Transactions API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch transactions" },
      { status: 500 },
    )
  }
}
