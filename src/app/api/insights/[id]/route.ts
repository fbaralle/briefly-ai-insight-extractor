import { NextResponse } from "next/server"

export async function DELETE(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const { id } = await params
    // In a real app, this would delete from a database
    return NextResponse.json({ success: true, id })
  } catch (error) {
    console.error("[API] Error deleting insight:", error)
    return NextResponse.json({ error: "Failed to delete insight" }, { status: 500 })
  }
}
