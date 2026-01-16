"use client"

import { InsightInput } from "@/components/input/InsightInput"
import { InsightOutput } from "@/components/output/InsightOutput"
import { AppHeader } from "@/components/layout/AppHeader"
import { SaveButton } from "@/components/layout/SaveButton"
import { LoadButton } from "@/components/layout/LoadButton"
import { HistoryLoader } from "@/components/layout/HistoryLoader"
import { ThemeToggle } from "@/components/layout/ThemeToggle"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <AppHeader>
        <div className="flex items-center gap-3">
          <LoadButton />
          <SaveButton />
          <HistoryLoader />
          <ThemeToggle />
        </div>
      </AppHeader>

      <div className="container mx-auto px-4 py-8 max-w-[1600px]">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className="lg:sticky lg:top-24 h-fit">
            <InsightInput />
          </div>

          {/* Right Column - Output */}
          <div>
            <InsightOutput />
          </div>
        </div>
      </div>
    </div>
  )
}
