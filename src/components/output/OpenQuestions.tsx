"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface OpenQuestionsProps {
  questions: string[]
}

export function OpenQuestions({ questions }: OpenQuestionsProps) {
  return (
    <Card className="border-l-2 border-l-accent-blue/40">
      <CardHeader>
        <CardTitle>Open Questions</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {questions?.map((question, index) => (
            <li key={index} className="flex gap-2 text-sm">
              <span className="text-muted-foreground mt-1">•</span>
              <span>{question}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
