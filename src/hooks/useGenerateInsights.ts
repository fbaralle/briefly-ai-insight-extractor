"use client"

import { useCallback } from "react"
import { useInsightStore } from "@/lib/store"
import { insightApi } from "@/lib/api"

export function useGenerateInsights() {
  const { inputText, docType, outputMode, setStatus, setReport, setError } = useInsightStore()

  const generateInsights = useCallback(async () => {
    if (!inputText.trim()) return

    setStatus("processing")
    setError(null)

    try {
      console.log("[APP] Starting insight generation...")
      console.log("[APP] Input length:", inputText.length)
      console.log("[APP] Doc type:", docType)
      console.log("[APP] Output mode:", outputMode)

      const report = await insightApi.analyze(inputText, docType, outputMode)

      console.log("[APP] Received report:", report)
      console.log("[APP] Report has executiveSummary:", !!report?.executiveSummary)

      if (!report) {
        throw new Error("No report received from API")
      }

      setReport(report)
      setStatus("success")
      console.log("[APP] Status set to success, report stored")
    } catch (err) {
      console.error("[APP] Error generating insights:", err)
      setError(err instanceof Error ? err.message : "An error occurred")
      setStatus("error")
      setReport(null)
    }
  }, [inputText, docType, outputMode, setStatus, setReport, setError])

  return { generateInsights }
}
