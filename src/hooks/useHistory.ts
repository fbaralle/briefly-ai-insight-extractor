"use client"

import { useState, useCallback, useEffect } from "react"
import { useInsightStore } from "@/lib/store"
import { insightApi } from "@/lib/api"
import type { SavedInsight } from "@/lib/types"

export function useHistory() {
  const [isSaving, setIsSaving] = useState(false)
  const [isLoadingHistory, setIsLoadingHistory] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)

  const { inputText, docType, outputMode, report, setSavedInsights, savedInsights, loadInsight } = useInsightStore()

  // Load history on mount
  useEffect(() => {
    loadHistory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const loadHistory = useCallback(async () => {
    setIsLoadingHistory(true)
    try {
      const insights = await insightApi.getHistory()
      setSavedInsights(insights || [])
    } catch (error) {
      console.error("[APP] Error loading history:", error)
      setSavedInsights([])
    } finally {
      setIsLoadingHistory(false)
    }
  }, [setSavedInsights])

  const saveInsight = useCallback(async () => {
    if (!report) return

    setIsSaving(true)
    setSaveSuccess(false)

    try {
      const savedInsight = await insightApi.saveInsight({
        inputText,
        docType,
        outputMode,
        report,
        title: `Insight - ${new Date().toLocaleString()}`,
      })

      // Download file to user's computer
      const blob = new Blob([JSON.stringify(savedInsight, null, 2)], { type: "application/json" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = `insight-${savedInsight.id}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)

      // Refresh history
      await loadHistory()

      setSaveSuccess(true)
      setTimeout(() => setSaveSuccess(false), 3000)
    } catch (error) {
      console.error("[APP] Error saving insight:", error)
    } finally {
      setIsSaving(false)
    }
  }, [inputText, docType, outputMode, report, loadHistory])

  const loadInsightFromHistory = useCallback(
    (insight: SavedInsight) => {
      loadInsight(insight)
    },
    [loadInsight],
  )

  const deleteInsight = useCallback(
    async (id: string) => {
      try {
        await insightApi.deleteInsight(id)
        await loadHistory()
      } catch (error) {
        console.error("[APP] Error deleting insight:", error)
      }
    },
    [loadHistory],
  )

  const loadInsightFromFile = useCallback(
    async (file: File) => {
      try {
        const text = await file.text()
        const data = JSON.parse(text)

        // Validate the structure
        if (!validateInsightStructure(data)) {
          throw new Error("Invalid insight file structure")
        }

        // Load the insight
        loadInsight(data as SavedInsight)
        return { success: true, message: "Insight loaded successfully" }
      } catch (error) {
        console.error("[APP] Error loading insight from file:", error)
        if (error instanceof SyntaxError) {
          return { success: false, message: "Invalid JSON file" }
        }
        return { success: false, message: error instanceof Error ? error.message : "Failed to load insight" }
      }
    },
    [loadInsight],
  )

  return {
    saveInsight,
    loadInsightFromHistory,
    loadInsightFromFile,
    deleteInsight,
    loadHistory,
    isSaving,
    isLoadingHistory,
    saveSuccess,
    savedInsights,
  }
}

function validateInsightStructure(data: unknown): boolean {
  if (!data || typeof data !== "object") return false

  const insight = data as Record<string, unknown>

  // Check required fields
  if (!insight.id || typeof insight.id !== "string") return false
  if (!insight.timestamp || typeof insight.timestamp !== "number") return false
  if (!insight.inputText || typeof insight.inputText !== "string") return false
  if (!insight.docType || typeof insight.docType !== "string") return false
  if (!insight.outputMode || typeof insight.outputMode !== "string") return false
  if (!insight.report || typeof insight.report !== "object") return false

  const report = insight.report as Record<string, unknown>

  // Check report structure
  if (!Array.isArray(report.executiveSummary)) return false
  if (!Array.isArray(report.keyThemes)) return false
  if (!Array.isArray(report.actionItems)) return false
  if (!Array.isArray(report.risks)) return false
  if (!Array.isArray(report.openQuestions)) return false
  if (!Array.isArray(report.customSections)) return false
  if (!report.modelNotes || typeof report.modelNotes !== "object") return false

  return true
}
