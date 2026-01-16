"use client"

import { useInsightStore } from "@/lib/store"
import { ExecutiveSummary } from "./ExecutiveSummary"
import { KeyThemes } from "./KeyThemes"
import { ActionItems } from "./ActionItems"
import { Risks } from "./Risks"
import { OpenQuestions } from "./OpenQuestions"
import { CustomSections } from "./CustomSections"
import { ModelNotes } from "./ModelNotes"
import { EmptyState } from "./EmptyState"
import { ProcessingState } from "./ProcessingState"
import { ErrorState } from "./ErrorState"

export function InsightOutput() {
  const { report, status, error } = useInsightStore()

  if (status === "idle") {
    return <EmptyState />
  }

  if (status === "processing") {
    return <ProcessingState />
  }

  if (status === "error") {
    return <ErrorState message={error || undefined} />
  }

  if (!report) {
    return <ErrorState message="No data available. Please try generating insights again." />
  }

  return (
    <div className="space-y-6">
      <ExecutiveSummary items={report.executiveSummary} />
      <KeyThemes themes={report.keyThemes} />
      <ActionItems items={report.actionItems} />
      <Risks risks={report.risks} />
      <OpenQuestions questions={report.openQuestions} />
      {report.customSections && report.customSections.length > 0 && <CustomSections sections={report.customSections} />}
      <ModelNotes notes={report.modelNotes} />
    </div>
  )
}
