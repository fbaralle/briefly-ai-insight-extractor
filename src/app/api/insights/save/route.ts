import { NextResponse } from "next/server"
import type { SavedInsight } from "@/lib/types"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { inputText, docType, outputMode, report } = body

    // Create saved insight with ID and timestamp
    const savedInsight: SavedInsight = {
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      inputText,
      docType,
      outputMode,
      report,
    }

    // Convert to JSON string for file storage
    const jsonData = JSON.stringify(savedInsight, null, 2)

    // In a real app, this would save to a database or file system
    // For now, we'll return the data and let the client handle file download
    return NextResponse.json(savedInsight)
  } catch (error) {
    console.error("[API] Error saving insight:", error)
    return NextResponse.json({ error: "Failed to save insight" }, { status: 500 })
  }
}
