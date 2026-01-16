import { create } from "zustand"
import type { DocumentType, OutputMode, Status, InsightReport, SavedInsight } from "./types"

interface InsightState {
  // Input state
  inputText: string
  docType: DocumentType
  outputMode: OutputMode

  // Output state
  status: Status
  report: InsightReport | null
  error: string | null

  // History
  savedInsights: SavedInsight[]

  // Actions
  setInputText: (text: string) => void
  setDocType: (type: DocumentType) => void
  setOutputMode: (mode: OutputMode) => void
  setStatus: (status: Status) => void
  setReport: (report: InsightReport | null) => void
  setError: (error: string | null) => void
  setSavedInsights: (insights: SavedInsight[]) => void
  clearAll: () => void
  loadInsight: (insight: SavedInsight) => void
}

export const useInsightStore = create<InsightState>((set) => ({
  // Initial state
  inputText: "",
  docType: "auto-detect",
  outputMode: "flexible",
  status: "idle",
  report: null,
  error: null,
  savedInsights: [],

  // Actions
  setInputText: (text) => set({ inputText: text }),
  setDocType: (type) => set({ docType: type }),
  setOutputMode: (mode) => set({ outputMode: mode }),
  setStatus: (status) => set({ status }),
  setReport: (report) => set({ report }),
  setError: (error) => set({ error }),
  setSavedInsights: (insights) => set({ savedInsights: insights }),

  clearAll: () =>
    set({
      inputText: "",
      docType: "auto-detect",
      outputMode: "flexible",
      status: "idle",
      report: null,
      error: null,
    }),

  loadInsight: (insight) =>
    set({
      inputText: insight.inputText,
      docType: insight.docType,
      outputMode: insight.outputMode,
      report: insight.report,
      status: "success",
      error: null,
    }),
}))
