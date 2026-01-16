"use client"

import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { OutputMode } from "@/lib/types"

interface OutputModeSelectProps {
  value: OutputMode
  onChange: (value: OutputMode) => void
  disabled?: boolean
}

export function OutputModeSelect({ value, onChange, disabled }: OutputModeSelectProps) {
  return (
    <div className="flex-1 flex flex-col gap-2">
      <label htmlFor="output-mode" className="text-sm font-medium flex items-center gap-2">
        Output mode
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-xs">
                Flexible mode adapts sections based on content. Strict mode always includes all sections, even if
                minimal data is available.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </label>
      <select
        id="output-mode"
        value={value}
        onChange={(e) => onChange(e.target.value as OutputMode)}
        className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled}
      >
        <option value="flexible">Flexible</option>
        <option value="strict">Strict</option>
      </select>
    </div>
  )
}
