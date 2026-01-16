"use client"

import { FileText } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center px-4">
      <div className="rounded-full p-4 mb-4 bg-muted">
        <FileText className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">No insights yet</h3>
      <p className="text-muted-foreground text-sm max-w-md">
        Paste your document in the left panel and click 'Generate insights' to get started.
      </p>
    </div>
  )
}
