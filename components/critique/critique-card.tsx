"use client"

import Link from "next/link"
import type { Critique } from "@/lib/critique-types"
import { cn } from "@/lib/utils"

interface CritiqueCardProps {
  critique: Critique
}

export function CritiqueCard({ critique }: CritiqueCardProps) {
  const formattedDate = new Date(critique.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })

  const visibleTags = critique.selectedTags.slice(0, 5)
  const remainingTags = critique.selectedTags.length - 5

  return (
    <Link
      href={`/critique/${critique.id}`}
      className="group relative block bg-background transition-all duration-200 hover:shadow-lg hover:-translate-y-1 overflow-hidden"
    >
      {/* Corner frame decoration */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-foreground transition-opacity group-hover:opacity-0" />
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-foreground transition-opacity group-hover:opacity-0" />
      <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-foreground transition-opacity group-hover:opacity-0" />
      <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-foreground transition-opacity group-hover:opacity-0" />
      
      {/* Dashed border on hover */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" preserveAspectRatio="none">
        <rect
          x="1"
          y="1"
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="8 4"
          className="animate-dash text-foreground"
        />
      </svg>
      
      <div className="p-5 flex flex-col gap-4">
        {/* Prompt Preview */}
        <p className="text-sm text-foreground line-clamp-2 leading-relaxed min-h-[2.5rem]">
          {critique.prompt || "No prompt entered"}
        </p>
        
        {/* Metadata Row */}
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-wide">
            {formattedDate}
          </span>
          {critique.overallWinner && (
            <span className={cn(
              "w-7 h-7 flex items-center justify-center text-xs font-bold",
              "bg-foreground text-background"
            )}>
              {critique.overallWinner}
            </span>
          )}
        </div>
        
        {/* Tags */}
        {critique.selectedTags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {visibleTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide border border-foreground/30 text-foreground/70"
              >
                {tag}
              </span>
            ))}
            {remainingTags > 0 && (
              <span className="px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
                +{remainingTags} more
              </span>
            )}
          </div>
        )}
        
        {/* View Details Link */}
        <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground group-hover:text-foreground transition-colors">
          VIEW DETAILS
        </span>
      </div>
    </Link>
  )
}
