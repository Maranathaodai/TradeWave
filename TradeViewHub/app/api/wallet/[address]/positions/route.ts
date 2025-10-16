import { type NextRequest, NextResponse } from "next/server"
import { getWalletPositions } from "@/lib/zerion-client"

export async function GET(request: NextRequest, { params }: { params: Promise<{ address: string }> }) {
  try {
    const { address } = await params

    if (!address) {
      return NextResponse.json({ error: "Wallet address is required" }, { status: 400 })
    }

    const positions = await getWalletPositions(address)
    return NextResponse.json(positions)
  } catch (error) {
    console.error("[v0] Positions API error:", error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to fetch positions" },
      { status: 500 },
    )
  }
}
