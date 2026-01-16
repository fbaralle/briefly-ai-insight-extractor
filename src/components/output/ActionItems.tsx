"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ActionItem } from "@/lib/types"
import { getConfidenceColor } from "./Risks"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"
import { Info } from "lucide-react"

interface ActionItemsProps {
  items: ActionItem[]
}

export function ActionItems({ items }: ActionItemsProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500/10 text-red-400 border-red-500/20"
      case "medium":
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
      case "low":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <Card className="border-l-2 border-l-accent-blue/40">
      <CardHeader>
        <CardTitle>Action Items</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {items?.map((item, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 p-3 rounded-lg bg-muted/30 border border-border"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium">{item.task}</p>
                <p className="text-xs text-muted-foreground mt-1">Owner: {item.owner}</p>
                <Badge variant="outline" className={`mt-2 ${getConfidenceColor(item.confidence)}`}>
                  {item.confidence} confidence
                </Badge>
              </div>
              <div className="flex gap-2 items-end flex-col">
                <Badge variant="outline" className={getPriorityColor(item.priority)}>
                  {item.priority}
                </Badge>
                <span className="text-xs text-muted-foreground whitespace-nowrap">Due: {item.due}</span>
                <TooltipProvider>
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <span className="flex gap-2 text-xs items-center text-muted-foreground py-1 px-2 bg-accent pointer hover:animate-pulse rounded-sm">
                        EVIDENCE
                        <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help" />
                      </span>
                    </TooltipTrigger>
                    <TooltipContent className="max-w-xs">
                      <div className="text-xs">
                        <p className="text-xs font-medium text-muted-foreground mb-2">Evidence:</p>
                        <ul className="space-y-1">
                          {item.evidence.map((quote, qIndex) => (
                            <li
                              key={qIndex}
                              className="text-xs text-muted-foreground italic pl-3 border-l-2 border-muted"
                            >
                              "{quote}"
                            </li>
                          ))}
                        </ul>
                      </div>
                    </TooltipContent>
                  </Tooltip>
                </TooltipProvider>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
