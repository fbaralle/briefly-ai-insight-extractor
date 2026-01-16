import { NextResponse } from "next/server"
import sample1 from "../../../../../samples/sample1.json"
import sample2 from "../../../../../samples/sample2.json"
import sample3 from "../../../../../samples/sample3.json"
import { shouldUseMockLLM } from "@/lib/utils"

export const mockSavedInsights = [sample1, sample2, sample3]

export async function GET() {
  try {
    const useMock = shouldUseMockLLM()

    if (useMock) {
      await new Promise((resolve) => setTimeout(resolve, 3000))
      return NextResponse.json({
        insights: mockSavedInsights,
      })
    }
    // In a real app, this would fetch from a database
    // For now, return empty array as history is stored client-side via file downloads
    return NextResponse.json({ insights: [] })
  } catch (error) {
    console.error("[API] Error fetching history:", error)
    return NextResponse.json({ error: "Failed to fetch history" }, { status: 500 })
  }
}
