"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { History, Loader2, Trash2 } from "lucide-react"
import { useHistory } from "@/hooks/useHistory"

export function HistoryLoader() {
  const { savedInsights, loadInsightFromHistory, deleteInsight, isLoadingHistory, loadHistory } = useHistory()

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="sm">
          <History className="mr-2 h-4 w-4" />
          History
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-80" align="end">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold">Saved Insights</h3>
            <Button variant="ghost" size="sm" onClick={loadHistory} disabled={isLoadingHistory}>
              {isLoadingHistory ? <Loader2 className="h-4 w-4 animate-spin" /> : "Refresh"}
            </Button>
          </div>

          <ScrollArea className="h-[300px]">
            {!savedInsights || savedInsights.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No saved insights yet</p>
            ) : (
              <div className="space-y-2">
                {savedInsights?.map((insight) => (
                  <div
                    key={insight.id}
                    className="flex items-start justify-between gap-2 p-3 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
                  >
                    <button
                      onClick={() => loadInsightFromHistory(insight)}
                      className="flex-1 text-left text-sm space-y-1"
                    >
                      <p className="font-medium">{insight.id}</p>
                      <p className="text-xs text-muted-foreground">{new Date(insight.timestamp).toLocaleString()}</p>
                    </button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        deleteInsight(insight.id)
                      }}
                      className="h-8 w-8 p-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </PopoverContent>
    </Popover>
  )
}
