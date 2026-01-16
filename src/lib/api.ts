import axios from "axios"
import type { DocumentType, OutputMode, InsightReport, SavedInsight } from "./types"

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.request.use((config) => {
  console.log("[API] Request:", config.method?.toUpperCase(), config.url)
  return config
})

api.interceptors.response.use(
  (response) => {
    console.log("[API] Response:", response.status, response.config.url)
    console.log("[API] Response data:", response.data)
    return response
  },
  (error) => {
    console.error("[API] Error:", error.message)
    return Promise.reject(error)
  },
)

export const insightApi = {
  analyze: async (text: string, docType: DocumentType, outputMode: OutputMode): Promise<InsightReport> => {
    const response = await api.post<{ report: InsightReport }>("/analyze", {
      text,
      docType,
      outputMode,
    })
    // API returns { report: InsightReport }, so we access response.data.report
    return response.data.report
  },

  saveInsight: async (insight: Omit<SavedInsight, "id" | "timestamp">): Promise<SavedInsight> => {
    const response = await api.post<SavedInsight>("/insights/save", insight)
    return response.data
  },

  getHistory: async (): Promise<SavedInsight[]> => {
    const response = await api.get<{ insights: SavedInsight[] }>("/insights/history")
    return response.data.insights
  },

  deleteInsight: async (id: string): Promise<void> => {
    await api.delete(`/insights/${id}`)
  },
}
