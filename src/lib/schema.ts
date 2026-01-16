import { z } from "zod"

export const PrioritySchema = z.enum(["high", "medium", "low"])
export const ConfidenceSchema = z.enum(["high", "medium", "low"])

export const ThemeSchema = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  evidence: z.array(z.string().min(1)).default([]),
})

export const ActionItemSchema = z.object({
  task: z.string().min(1),
  owner: z.string().default("TBD"),
  priority: PrioritySchema,
  due: z.string().default("TBD"),
  confidence: ConfidenceSchema,
  evidence: z.array(z.string().min(1)).default([]).optional(),
})

export const RiskSchema = z.object({
  description: z.string().min(1),
  confidence: ConfidenceSchema,
  evidence: z.array(z.string().min(1)).default([]).optional(),
})

export const CustomSectionSchema = z.object({
  title: z.string().min(1),
  content: z.array(z.string().min(1)).default([]),
})

export const ModelNotesSchema = z.object({
  warnings: z.array(z.string()).default([]),
  confidence: z.string().min(1),
  coverageRatio: z.number().default(0.5),
})

export const InsightReportSchema = z.object({
  executiveSummary: z.array(z.string().min(1)).default([]),
  keyThemes: z.array(ThemeSchema).default([]),
  actionItems: z.array(ActionItemSchema).default([]),
  risks: z.array(RiskSchema).default([]),
  openQuestions: z.array(z.string().min(1)).default([]),
  customSections: z.array(CustomSectionSchema).default([]),
  modelNotes: ModelNotesSchema,
})

export const AnalyzeRequestSchema = z.object({
  text: z.string().min(1, "text is required"),
  docType: z.enum(["auto-detect", "meeting", "interview", "customer_feedback", "other"]).default("auto-detect"),
  outputMode: z.enum(["flexible", "strict"]).default("flexible"),
})

export type InsightReport = z.infer<typeof InsightReportSchema>
