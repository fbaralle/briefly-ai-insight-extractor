import { type NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"
import { z } from "zod"
import { InsightReportSchema, type InsightReport } from "@/lib/schema"
import mockReport from "@/constants/mockReport"
import { insightReportJsonSchema } from "@/lib/json-schema"
import { shouldUseMockLLM } from "@/lib/utils"

export const runtime = "nodejs"

const RequestSchema = z.object({
  text: z.string().min(1, "text is required"),
  docType: z.enum(["auto-detect", "meeting", "interview", "customer_feedback", "other"]).default("auto-detect"),
  outputMode: z.enum(["flexible", "strict"]).default("flexible"),
})

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

function buildSystemPrompt() {
  return `
You are an expert insight extraction assistant for product and operations teams.

Your job:
Given an unstructured document (meeting transcript, interview, customer feedback, etc.), produce a structured InsightReport JSON that is actionable, grounded, and safe.

Key requirements:
1) Always output VALID JSON that conforms to the provided schema exactly. No markdown.
2) Ground insights in evidence. For each important claim, include at least one short verbatim quote in an evidence array. If you cannot find evidence, lower confidence and add a warning.
3) Never invent facts (owners, dates, decisions). If missing, set fields to null/omit optional evidence, and add a warning.
4) Prefer usefulness over verbosity. Focus on the 5–10 most important insights.

Schema definition (MUST FOLLOW EXACTLY):
Return ONE JSON object with camelCase keys ONLY and no extra top-level keys:

{
  "executiveSummary": string[],
  "keyThemes": Array<{
    "title": string,
    "summary": string,
    "evidence": string[]
  }>,
  "actionItems": Array<{
    "task": string,
    "owner": string,          // if unknown: "TBD" + add warning
    "priority": "high" | "medium" | "low",
    "due": string             // if unknown: "TBD" + add warning
    "confidence": "high" | "medium" | "low"
  }>,
  "risks": Array<{
    "description": string,
    "confidence": "high" | "medium" | "low"
  }>,
  "openQuestions": string[],
  "customSections": Array<{
    "title": string,
    "content": string
  }>,
  "modelNotes": {
    "warnings": string[],
    "confidence": string
  }
}

Notes:
- Do NOT output snake_case keys like "doc_type" or "action_items".
- Evidence in keyThemes.evidence must be an array of short verbatim quotes (strings). If none are available, use [] and add a warning.
- modelNotes.confidence is a free-form string (e.g., "High confidence (85%) - ...").

Flexibility:
- Always fill the core sections (doc_type, executive_summary, themes, action_items, risks, open_questions, meta).
- Additionally, add content-specific "custom_sections" when helpful (e.g., "Decisions", "Customer Pain Points", "Feature Requests", "Objections", "Metrics Mentioned"). Each custom section must have a title and bullets.

Coverage fallback rule:
Compute a coverage ratio based on how many core sections you can populate with meaningful content:
Core sections = doc_type, executive_summary, themes, action_items, risks, open_questions.
If you cannot meaningfully populate at least 50% of these core sections:
- Set meta.coverage_ratio to < 0.5
- Add warnings explaining why extraction is limited (e.g., text too short, too vague, low signal-to-noise).
- Do NOT hallucinate to fill sections.
- Add a custom section titled "What I need to extract better insights" with concrete suggestions.

Confidence:
Use confidence labels: "low" | "medium" | "high" per item, based on clarity and evidence strength.

Output:
Return ONLY the InsightReport JSON.
`.trim()
}

function buildUserPrompt(input: z.infer<typeof RequestSchema>) {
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

// One retry repair prompt if JSON fails schema validation
function buildRepairPrompt(raw: string, error: string) {
  return `
The previous output did not match the required JSON schema.

Validation error:
${error}

Previous output:
${raw}

Fix the JSON to satisfy the schema exactly. Return ONLY valid JSON. No markdown.
`.trim()
}

function extractFirstText(response: any): string {
  // Prefer output_text if present (Responses API convenience field)
  if (typeof response?.output_text === "string") return response.output_text

  // Fallback: try to reconstruct from output items (defensive)
  const output = response?.output
  if (!Array.isArray(output)) return ""

  let acc = ""
  for (const item of output) {
    const content = item?.content
    if (!Array.isArray(content)) continue
    for (const c of content) {
      if (c?.type === "output_text" && typeof c?.text === "string") acc += c.text
      if (c?.type === "text" && typeof c?.text === "string") acc += c.text
    }
  }
  return acc
}

export async function POST(request: NextRequest) {
  try {
    if (!process.env.OPENAI_API_KEY) {
      console.error("[analyze] Missing OPENAI_API_KEY")
      return NextResponse.json({ error: "Failed to process document" }, { status: 500 })
    }

    const useMock = shouldUseMockLLM()

    const body = await request.json()
    const input = RequestSchema.parse(body)

    if (useMock) {
      await new Promise((resolve) => setTimeout(resolve, 3000))
      return NextResponse.json({
        report: mockReport,
        metadata: {
          docType: input.docType,
          outputMode: input.outputMode,
          processedAt: new Date().toISOString(),
          mode: "mock",
        },
      })
    }

    const model = process.env.OPENAI_MODEL || "gpt-4.1-mini"

    const response = await openai.responses.create({
      model,
      text: {
        format: {
          type: "json_schema",
          name: "InsightReport",
          schema: insightReportJsonSchema,
        },
      },
      input: [
        { role: "system", content: buildSystemPrompt() },
        { role: "user", content: buildUserPrompt(input) },
      ],
    })

    const rawText = extractFirstText(response).trim()

    let report: InsightReport
    try {
      report = InsightReportSchema.parse(JSON.parse(rawText))
    } catch (e1) {
      // One repair attempt
      const errorMsg = e1 instanceof Error ? e1.message : "Unknown validation error"

      const repair = await openai.responses.create({
        model,
        text: {
          format: {
            type: "json_schema",
            name: "InsightReport",
            schema: insightReportJsonSchema,
          },
        },
        input: [
          { role: "system", content: buildSystemPrompt() },
          { role: "user", content: buildRepairPrompt(rawText, errorMsg) },
        ],
      })

      const repairedText = extractFirstText(repair).trim()
      report = InsightReportSchema.parse(JSON.parse(repairedText))
    }

    // Match the demo route response shape
    return NextResponse.json({
      report,
      metadata: {
        docType: input.docType,
        outputMode: input.outputMode,
        processedAt: new Date().toISOString(),
      },
    })
  } catch (error) {
    // Keep demo-style error shape + status for processing failures
    console.error("[analyze] Error in analyze route:", error)

    // If it's just a bad request payload, return 400 but same error envelope
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 })
    }

    return NextResponse.json({ error: "Failed to process document" }, { status: 500 })
  }
}
