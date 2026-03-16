"use client"

import { Plus } from "lucide-react"
import { cn } from "@/lib/utils"
import type { Turn } from "@/lib/critique-types"

interface TurnNavigatorProps {
  turns: Turn[]
  activeTurnIndex: number
  onTurnSelect: (index: number) => void
  onAddTurn: () => void
}

export function TurnNavigator({
  turns,
  activeTurnIndex,
  onTurnSelect,
  onAddTurn,
}: TurnNavigatorProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {turns.map((turn, index) => (
        <button
          key={turn.id}
          type="button"
          onClick={() => onTurnSelect(index)}
          className={cn(
            "relative flex items-center gap-2 px-4 py-2 border transition-all duration-200 group",
            index === activeTurnIndex
              ? "bg-foreground text-background border-foreground"
              : "bg-transparent text-foreground border-foreground hover:border-transparent"
          )}
        >
          <span className="font-mono text-sm font-medium">
            Turn {index + 1}
          </span>
          {turn.selectedModel && (
            <span
              className={cn(
                "text-xs font-bold px-1.5 py-0.5 border",
                index === activeTurnIndex
                  ? "border-background/50 text-background"
                  : "border-foreground/50 text-foreground"
              )}
            >
              {turn.selectedModel}
            </span>
          )}
          {/* Animated border effect on hover */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <rect
              x="0.5"
              y="0.5"
              width="calc(100% - 1px)"
              height="calc(100% - 1px)"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="8 4"
              className="animate-dash"
            />
          </svg>
        </button>
      ))}
      
      {/* Add Turn Button */}
      <button
        type="button"
        onClick={onAddTurn}
        className="relative flex items-center justify-center w-10 h-10 border border-foreground bg-transparent text-foreground transition-all duration-200 hover:border-transparent group"
      >
        <Plus className="w-5 h-5" strokeWidth={1.5} />
        {/* Animated border */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="0.5"
            y="0.5"
            width="calc(100% - 1px)"
            height="calc(100% - 1px)"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="8 4"
            className="animate-dash"
          />
        </svg>
      </button>
    </div>
  )
}
