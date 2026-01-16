"use client"

import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import type { ModelNotes as ModelNotesType } from "@/lib/types"

interface ModelNotesProps {
  notes: ModelNotesType
}

export function ModelNotes({ notes }: ModelNotesProps) {
  return (
    <Card className="border-l-2 border-l-accent-blue/40">
      <CardHeader>
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="model-notes" className="border-0">
            <AccordionTrigger className="py-0 hover:no-underline">
              <CardTitle className="text-base">Model Notes</CardTitle>
            </AccordionTrigger>
            <AccordionContent className="pt-4">
              <div className="space-y-3">
                {notes.warnings.length > 0 && (
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Warnings:</p>
                    <ul className="space-y-1">
                      {notes.warnings?.map((warning, index) => (
                        <li key={index} className="text-xs text-muted-foreground flex gap-2">
                          <span>•</span>
                          <span>{warning}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">
                    Coverage Ratio: {Number(notes.coverageRatio) * 100}%
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-1">Confidence:</p>
                  <p className="text-xs text-muted-foreground">{notes.confidence}</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardHeader>
    </Card>
  )
}
