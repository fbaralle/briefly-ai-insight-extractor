"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { ActionItem } from "@/lib/types"
import { getConfidenceColor } from "./Risks"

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
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
