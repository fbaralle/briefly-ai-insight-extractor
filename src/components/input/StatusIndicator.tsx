"use client"

import type { Status } from "@/lib/types"

interface StatusIndicatorProps {
  status: Status
}

export function StatusIndicator({ status }: StatusIndicatorProps) {
  const getStatusText = () => {
    switch (status) {
      case "processing":
        return "Analyzing document..."
      case "error":
        return "Error occurred. Please try again."
      case "success":
        return "Analysis complete!"
      default:
        return "Ready to analyze"
    }
  }

  const getStatusColor = () => {
    switch (status) {
      case "processing":
        return "text-blue-400"
      case "error":
        return "text-red-400"
      case "success":
        return "text-green-400"
      default:
        return "text-muted-foreground"
    }
  }

  return <div className={`text-sm ${getStatusColor()}`}>{getStatusText()}</div>
}
