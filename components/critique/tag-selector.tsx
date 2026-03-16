"use client"

import { cn } from "@/lib/utils"

interface TagSelectorProps {
  selectedTags: string[]
  onTagToggle: (tag: string) => void
}

const TAG_CATEGORIES = {
  "RESPONSE QUALITY": ["ACCURATE", "DETAILED", "CONCISE", "VAGUE", "INCOMPLETE"],
  "TECHNICAL ACCURACY": ["FACTUALLY CORRECT", "NEEDS VERIFICATION", "CONTAINS ERRORS"],
  "STYLE": ["PROFESSIONAL", "CONVERSATIONAL", "TOO FORMAL", "TOO CASUAL", "WELL-STRUCTURED"],
}

export function TagSelector({ selectedTags, onTagToggle }: TagSelectorProps) {
  return (
    <div className="flex flex-col gap-6">
      <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
        RELEVANT TAGS
      </h3>
      
      {Object.entries(TAG_CATEGORIES).map(([category, tags]) => (
        <div key={category} className="flex flex-col gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
            {category}
          </span>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <TagPill
                key={tag}
                tag={tag}
                isActive={selectedTags.includes(tag)}
                onClick={() => onTagToggle(tag)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

interface TagPillProps {
  tag: string
  isActive: boolean
  onClick: () => void
}

function TagPill({ tag, isActive, onClick }: TagPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "relative px-4 py-1.5 rounded-full text-[11px] font-semibold uppercase tracking-wide transition-all duration-200 group overflow-hidden",
        isActive
          ? "border-2 border-foreground text-background bg-foreground"
          : "border border-inactive text-inactive bg-transparent hover:border-transparent hover:text-foreground"
      )}
    >
      {tag}
      {!isActive && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" preserveAspectRatio="none">
          <rect
            x="1"
            y="1"
            width="calc(100% - 2px)"
            height="calc(100% - 2px)"
            rx="9999"
            ry="9999"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="6 3"
            className="animate-dash"
          />
        </svg>
      )}
    </button>
  )
}
