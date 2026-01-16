"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { Risk } from "@/lib/types"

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
                <Badge variant="outline" className={`ml-2 ${getConfidenceColor(risk.confidence)}`}>
                  {risk.confidence} confidence
                </Badge>
              </div>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
