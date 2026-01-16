export type DocumentType = "auto-detect" | "meeting" | "interview" | "customer-feedback" | "other"
export type OutputMode = "flexible" | "strict"
export type Priority = "high" | "medium" | "low"
export type Status = "idle" | "processing" | "error" | "success"

export interface ActionItem {
  task: string
  owner: string
  priority: Priority
  due: string
  confidence: "high" | "medium" | "low"
  evidence: string[]
}

export interface Theme {
  title: string
  summary: string
  evidence: string[]
}

export interface Risk {
  description: string
  confidence: "high" | "medium" | "low"
  evidence: string[]
}

export interface CustomSection {
  title: string
  content: string[]
}

export interface ModelNotes {
  warnings: string[]
  confidence: string
  coverageRatio: number
}

export interface InsightReport {
  executiveSummary: string[]
  keyThemes: Theme[]
  actionItems: ActionItem[]
  risks: Risk[]
  openQuestions: string[]
  customSections: CustomSection[]
  modelNotes: ModelNotes
}

export interface SavedInsight {
  id: string
  timestamp: number
  inputText: string
  docType: DocumentType
  outputMode: OutputMode
  report: InsightReport
}
