"use client"

import { AlertCircle } from "lucide-react"

interface ErrorStateProps {
  message?: string
}

export function ErrorState({ message }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center px-4">
      <div className="rounded-full p-4 mb-4 bg-destructive/10">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Error Processing Document</h3>
      <p className="text-muted-foreground text-sm max-w-md">
        {message || "An error occurred while processing your document. Please try again."}
      </p>
    </div>
  )
}
