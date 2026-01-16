"use client"

import { Button } from "@/components/ui/button"
import { Save, Loader2, Check } from "lucide-react"
import { useInsightStore } from "@/lib/store"
import { useHistory } from "@/hooks/useHistory"

export function SaveButton() {
  const { report } = useInsightStore()
  const { saveInsight, isSaving, saveSuccess } = useHistory()

  return (
    <Button onClick={saveInsight} disabled={!report || isSaving} variant="outline" size="sm">
      {isSaving ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Saving...
        </>
      ) : saveSuccess ? (
        <>
          <Check className="mr-2 h-4 w-4 text-green-500" />
          Saved!
        </>
      ) : (
        <>
          <Save className="mr-2 h-4 w-4" />
          Save
        </>
      )}
    </Button>
  )
}
