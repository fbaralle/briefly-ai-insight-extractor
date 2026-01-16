"use client"

import { Loader2 } from "lucide-react"

export function ProcessingState() {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center px-4">
      <div className="rounded-full p-4 mb-4 bg-primary/10">
        <Loader2 className="h-8 w-8 text-primary animate-spin" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Processing Document</h3>
      <p className="text-muted-foreground text-sm max-w-md">
        Analyzing your document and extracting insights. This may take a few moments...
      </p>
    </div>
  )
}
