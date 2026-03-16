"use client"

import { Plus } from "lucide-react"

interface AddTurnButtonProps {
  onClick: () => void
}

export function AddTurnButton({ onClick }: AddTurnButtonProps) {
  return (
    <div className="flex justify-center py-6">
      <button
        type="button"
        onClick={onClick}
        className="group relative w-14 h-14 flex items-center justify-center border border-foreground bg-transparent text-foreground transition-all duration-200 hover:scale-105 hover:bg-foreground hover:text-background"
      >
        <Plus className="w-8 h-8" strokeWidth={1.5} />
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
