"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { Theme } from "@/lib/types"

interface KeyThemesProps {
  themes: Theme[]
}

export function KeyThemes({ themes }: KeyThemesProps) {
  return (
    <Card className="border-l-2 border-l-accent-blue/40">
      <CardHeader>
        <CardTitle>Key Themes</CardTitle>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {themes?.map((theme, index) => (
            <AccordionItem key={index} value={`theme-${index}`}>
              <AccordionTrigger className="text-left">{theme.title}</AccordionTrigger>
              <AccordionContent>
                <div className="space-y-3 pt-2">
                  <p className="text-sm text-muted-foreground">{theme.summary}</p>
                  {theme.evidence.length > 0 && (
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-2">Evidence:</p>
                      <ul className="space-y-1">
                        {theme.evidence.map((quote, qIndex) => (
                          <li
                            key={qIndex}
                            className="text-xs text-muted-foreground italic pl-3 border-l-2 border-muted"
                          >
                            "{quote}"
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
