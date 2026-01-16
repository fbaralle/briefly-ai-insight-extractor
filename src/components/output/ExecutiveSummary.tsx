"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface ExecutiveSummaryProps {
  items: string[]
}

export function ExecutiveSummary({ items }: ExecutiveSummaryProps) {
  return (
    <Card className="border-l-2 border-l-accent-blue/40">
      <CardHeader>
        <CardTitle>Executive Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {items?.map((item, index) => (
            <li key={index} className="flex gap-2 text-sm leading-relaxed">
              <span className="text-muted-foreground mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
