"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { CustomSection } from "@/lib/types"

interface CustomSectionsProps {
  sections: CustomSection[]
}

export function CustomSections({ sections }: CustomSectionsProps) {
  if (sections.length === 0) return null

  return (
    <>
      {sections?.map((section, index) => (
        <Card key={index} className="border-l-2 border-l-accent-blue/40">
          <CardHeader>
            <CardTitle>{section.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {section.content?.map((ct, index) => (
                <li key={index} className="flex gap-2 text-sm">
                  <span className="text-muted-foreground mt-1">•</span>
                  <span>{ct}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ))}
    </>
  )
}
