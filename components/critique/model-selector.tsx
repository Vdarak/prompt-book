"use client"

import { cn } from "@/lib/utils"

interface ModelSelectorProps {
  selected: "A" | "B" | null
  onSelect: (model: "A" | "B") => void
  turnNumber: number
}

export function ModelSelector({ selected, onSelect, turnNumber }: ModelSelectorProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2">
        <span className="font-mono text-xs text-muted-foreground">Turn {turnNumber}</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <ModelButton
          model="A"
          isSelected={selected === "A"}
          onClick={() => onSelect("A")}
        />
        <ModelButton
          model="B"
          isSelected={selected === "B"}
          onClick={() => onSelect("B")}
        />
      </div>
    </div>
  )
}

interface ModelButtonProps {
  model: "A" | "B"
  isSelected: boolean
  onClick: () => void
}

function ModelButton({ model, isSelected, onClick }: ModelButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative aspect-[2/1] md:aspect-[3/1] flex items-center justify-center border transition-all duration-200",
        "group overflow-hidden",
        isSelected
          ? "bg-foreground text-background border-foreground"
          : "bg-transparent text-foreground border-foreground hover:border-transparent"
      )}
    >
      {/* Animated border effect on hover */}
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
      <span className="text-lg font-bold tracking-wider uppercase">
        MODEL {model}
      </span>
    </button>
  )
}
