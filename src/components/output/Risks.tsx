"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Risk } from "@/lib/types"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip"
import { Info } from "lucide-react"

export const getConfidenceColor = (confidence: string) => {
  switch (confidence) {
    case "high":
      return "bg-green-500/10 text-green-400 border-green-500/20"
    case "medium":
      return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20"
    case "low":
      return "bg-red-500/10 text-red-400 border-red-500/20"
    default:
      return "bg-muted text-muted-foreground"
  }
}

interface RisksProps {
  risks: Risk[]
}

export function Risks({ risks }: RisksProps) {
  return (
    <Card className="border-l-2 border-l-accent-blue/40">
      <CardHeader>
        <CardTitle>Risks</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3">
          {risks?.map((risk, index) => (
            <li key={index} className="flex gap-3 text-sm">
              <span className="text-muted-foreground mt-1">•</span>

              <div className="flex-1">
                <span>{risk.description}</span>
                <div className="flex items-center gap-2 max-w-min mt-1 ml-auto">
                  <Badge variant="outline" className={`${getConfidenceColor(risk.confidence)}`}>
                    {risk.confidence} confidence
                  </Badge>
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
                            {risk.evidence.map((quote, qIndex) => (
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
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
