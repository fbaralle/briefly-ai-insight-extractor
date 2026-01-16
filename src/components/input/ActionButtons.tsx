"use client"

import { Button } from "@/components/ui/button"
import { Loader2, RotateCcw } from "lucide-react"
import type { Status } from "@/lib/types"

interface ActionButtonsProps {
  onGenerate: () => void
  onClear: () => void
  onLoadSample: () => void
  status: Status
  hasText: boolean
}

export function ActionButtons({ onGenerate, onClear, onLoadSample, status, hasText }: ActionButtonsProps) {
  const isProcessing = status === "processing"

  return (
    <div className="flex flex-wrap gap-3">
      <Button onClick={onGenerate} disabled={!hasText || isProcessing} className="min-w-[140px]">
        {isProcessing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Processing
          </>
        ) : (
          "Generate insights"
        )}
      </Button>
      <Button variant="outline" onClick={onLoadSample} disabled={isProcessing}>
        Load sample
      </Button>
      <Button variant="outline" onClick={onClear} disabled={isProcessing || !hasText}>
        <RotateCcw className="mr-2 h-4 w-4" />
        Clear
      </Button>
    </div>
  )
}
