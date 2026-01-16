"use client"

import { useInsightStore } from "@/lib/store"
import { useGenerateInsights } from "@/hooks/useGenerateInsights"
import { TextInput } from "./TextInput"
import { DocumentTypeSelect } from "./DocumentTypeSelect"
import { OutputModeSelect } from "./OutputModeSelect"
import { ActionButtons } from "./ActionButtons"
import { StatusIndicator } from "./StatusIndicator"
import sample from "../../../samples/sample3.json"

export function InsightInput() {
  const { inputText, docType, outputMode, status, setInputText, setReport, setDocType, setOutputMode, clearAll } =
    useInsightStore()

  const { generateInsights } = useGenerateInsights()

  const handleLoadSample = () => {
    setInputText(sample.inputText)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold mb-2 text-balance">
          <span className="text-accent-blue">Briefly:</span> AI Insight Extractor
        </h1>
        <p className="text-muted-foreground text-pretty">
          Paste long-form text (meeting transcript, interview, feedback) and get structured insights.
        </p>
      </div>

      <TextInput value={inputText} onChange={setInputText} disabled={status === "processing"} />

      <div className="flex flex-col sm:flex-row gap-4">
        <DocumentTypeSelect value={docType} onChange={setDocType} disabled={status === "processing"} />
        <OutputModeSelect value={outputMode} onChange={setOutputMode} disabled={status === "processing"} />
      </div>

      <ActionButtons
        onGenerate={generateInsights}
        onClear={clearAll}
        onLoadSample={handleLoadSample}
        status={status}
        hasText={!!inputText.trim()}
      />

      <StatusIndicator status={status} />
    </div>
  )
}
