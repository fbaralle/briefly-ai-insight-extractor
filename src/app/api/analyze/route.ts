import { type NextRequest, NextResponse } from "next/server"
import OpenAI from "openai"
import { z } from "zod"
import { AnalyzeRequestSchema, InsightReportSchema, type InsightReport } from "@/lib/schema"
import mockReport from "@/constants/mockReport"
import { insightReportJsonSchema } from "@/lib/json-schema"
import { shouldUseMockLLM } from "@/lib/utils"
import { buildSystemPrompt } from "@/llm/system-prompt"
import { buildUserPrompt } from "@/llm/user-prompt"
import { buildRepairPrompt } from "@/llm/repair-prompt"

export const runtime = "nodejs"

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY })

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
    const input = AnalyzeRequestSchema.parse(body)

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
