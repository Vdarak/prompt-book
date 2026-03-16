"use client"

import { cn } from "@/lib/utils"

interface FeedbackSectionProps {
  title: string
  turnNumber: number
  value: string
  onChange: (value: string) => void
  isLast?: boolean
}

export function FeedbackSection({ title, turnNumber, value, onChange, isLast }: FeedbackSectionProps) {
  return (
    <div className={cn(
      "flex flex-col gap-3 p-4",
      !isLast && "border-b border-foreground"
    )}>
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-bold uppercase tracking-wide text-foreground">
          {title}
        </h4>
        <span className="font-mono text-xs text-muted-foreground">
          Turn {turnNumber}
        </span>
      </div>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Enter your notes..."
        className="w-full min-h-[80px] bg-transparent outline-none resize-none text-sm leading-relaxed text-foreground placeholder:text-inactive"
      />
    </div>
  )
}
