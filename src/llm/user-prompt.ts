import { AnalyzeRequestSchema } from "@/lib/schema"
import { z } from "zod"

export function buildUserPrompt(input: z.infer<typeof AnalyzeRequestSchema>) {
  return `
Inputs:
- docType: ${input.docType}
- outputMode: ${input.outputMode}

Document text:
"""
${input.text}
"""
`.trim()
}
