"use client"

import { Info } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import type { DocumentType } from "@/lib/types"

interface DocumentTypeSelectProps {
  value: DocumentType
  onChange: (value: DocumentType) => void
  disabled?: boolean
}

export function DocumentTypeSelect({ value, onChange, disabled }: DocumentTypeSelectProps) {
  return (
    <div className="flex-1 flex flex-col gap-2">
      <label htmlFor="doc-type" className="text-sm font-medium flex items-center gap-2">
        Document type
        <TooltipProvider>
          <Tooltip>
            <TooltipTrigger asChild>
              <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
            </TooltipTrigger>
            <TooltipContent className="max-w-xs">
              <p className="text-xs">
                Select the type of document you're analyzing. Auto-detect will analyze the content and determine the
                best approach. Different types may emphasize different insights.
              </p>
            </TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </label>
      <select
        id="doc-type"
        value={value}
        onChange={(e) => onChange(e.target.value as DocumentType)}
        className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        disabled={disabled}
      >
        <option value="auto-detect">Auto-detect</option>
        <option value="meeting">Meeting</option>
        <option value="interview">Interview</option>
        <option value="customer-feedback">Customer Feedback</option>
        <option value="other">Other</option>
      </select>
    </div>
  )
}
