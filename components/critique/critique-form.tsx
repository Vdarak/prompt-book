"use client"

import { useState } from "react"
import { PromptInput } from "./prompt-input"
import { ModelSelector } from "./model-selector"
import { FeedbackSection } from "./feedback-section"
import { TagSelector } from "./tag-selector"
import { TurnNavigator } from "./turn-navigator"
import { cn } from "@/lib/utils"
import type { Critique, Turn } from "@/lib/critique-types"
import { createEmptyTurn } from "@/lib/critique-types"
import { Check } from "lucide-react"
import { AddTurnButton } from "./add-turn-button" // Declared the variable here

interface CritiqueFormProps {
  initialData?: Critique
  onSave: (critique: Critique) => void
}

export function CritiqueForm({ initialData, onSave }: CritiqueFormProps) {
  const [turns, setTurns] = useState<Turn[]>(
    initialData?.turns ?? [createEmptyTurn("turn-1")]
  )
  const [activeTurnIndex, setActiveTurnIndex] = useState(0)
  const [selectedTags, setSelectedTags] = useState<string[]>(
    initialData?.selectedTags ?? []
  )
  const [overallComments, setOverallComments] = useState(
    initialData?.overallComments ?? ""
  )
  const [overallWinner, setOverallWinner] = useState<"A" | "B" | null>(
    initialData?.overallWinner ?? null
  )
  const [referenceUrl, setReferenceUrl] = useState(
    initialData?.referenceUrl ?? ""
  )
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

  const updateTurn = (turnId: string, updates: Partial<Turn>) => {
    setTurns((prev) =>
      prev.map((turn) =>
        turn.id === turnId ? { ...turn, ...updates } : turn
      )
    )
  }

  const addTurn = () => {
    const newTurn = createEmptyTurn(`turn-${turns.length + 1}`)
    setTurns((prev) => [...prev, newTurn])
    setActiveTurnIndex(turns.length)
  }

  const handleTagToggle = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag)
        ? prev.filter((t) => t !== tag)
        : [...prev, tag]
    )
  }

  const handleSave = async () => {
    setIsSaving(true)
    
    const critique: Critique = {
      id: initialData?.id ?? crypto.randomUUID(),
      prompt: turns[0]?.prompt ?? "",
      turns,
      selectedTags,
      overallComments,
      overallWinner,
      referenceUrl,
      createdAt: initialData?.createdAt ?? new Date(),
    }
    
    // Simulate save delay
    await new Promise((resolve) => setTimeout(resolve, 500))
    
    onSave(critique)
    setIsSaving(false)
    setShowSuccess(true)
    setTimeout(() => setShowSuccess(false), 2000)
  }

  return (
    <div className="flex flex-col gap-8">
      {/* Section 1: Turn Management */}
      <section className="flex flex-col gap-6">
        {/* Turn Navigator - Progressive Disclosure */}
        <TurnNavigator
          turns={turns}
          activeTurnIndex={activeTurnIndex}
          onTurnSelect={setActiveTurnIndex}
          onAddTurn={addTurn}
        />
        
        {/* Active Turn Content */}
        {turns[activeTurnIndex] && (
          <div key={turns[activeTurnIndex].id} className="flex flex-col gap-6 animate-in fade-in slide-in-from-top-4 duration-300">
            {/* Prompt Input for this turn */}
            <PromptInput 
              value={turns[activeTurnIndex].prompt} 
              onChange={(value) => updateTurn(turns[activeTurnIndex].id, { prompt: value })} 
            />
            
            <ModelSelector
              selected={turns[activeTurnIndex].selectedModel}
              onSelect={(model) => updateTurn(turns[activeTurnIndex].id, { selectedModel: model })}
              turnNumber={activeTurnIndex + 1}
            />
            
            {/* Section 3: Strengths & Weaknesses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground">
              {/* Model A Column */}
              <div className="bg-background flex flex-col">
                <FeedbackSection
                  title="MODEL A STRENGTHS"
                  turnNumber={activeTurnIndex + 1}
                  value={turns[activeTurnIndex].modelAStrengths}
                  onChange={(value) => updateTurn(turns[activeTurnIndex].id, { modelAStrengths: value })}
                />
                <FeedbackSection
                  title="MODEL A WEAKNESSES"
                  turnNumber={activeTurnIndex + 1}
                  value={turns[activeTurnIndex].modelAWeaknesses}
                  onChange={(value) => updateTurn(turns[activeTurnIndex].id, { modelAWeaknesses: value })}
                  isLast
                />
              </div>
              
              {/* Model B Column */}
              <div className="bg-background flex flex-col">
                <FeedbackSection
                  title="MODEL B STRENGTHS"
                  turnNumber={activeTurnIndex + 1}
                  value={turns[activeTurnIndex].modelBStrengths}
                  onChange={(value) => updateTurn(turns[activeTurnIndex].id, { modelBStrengths: value })}
                />
                <FeedbackSection
                  title="MODEL B WEAKNESSES"
                  turnNumber={activeTurnIndex + 1}
                  value={turns[activeTurnIndex].modelBWeaknesses}
                  onChange={(value) => updateTurn(turns[activeTurnIndex].id, { modelBWeaknesses: value })}
                  isLast
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Section 5: Tag Selection */}
      <section className="border-t border-foreground pt-6">
        <TagSelector selectedTags={selectedTags} onTagToggle={handleTagToggle} />
      </section>

      {/* Section 6: Overall Assessment */}
      <section className="border-t border-foreground pt-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="flex-1 md:w-[60%]">
            <label className="block text-xs font-bold uppercase tracking-wide text-foreground mb-3">
              OVERALL COMMENTS
            </label>
            <textarea
              value={overallComments}
              onChange={(e) => setOverallComments(e.target.value)}
              placeholder="Enter your overall assessment..."
              className="w-full min-h-[120px] bg-transparent border-b border-foreground/30 outline-none resize-none text-sm leading-relaxed text-foreground placeholder:text-inactive focus:border-foreground transition-colors"
            />
          </div>
          
          <div className="md:w-[40%]">
            <label className="block text-xs font-bold uppercase tracking-wide text-foreground mb-3">
              OVERALL WINNER
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setOverallWinner("A")}
                className={cn(
                  "relative py-4 border transition-all duration-200 text-lg font-bold tracking-wider uppercase group overflow-hidden",
                  overallWinner === "A"
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-foreground hover:border-transparent"
                )}
              >
                A
                {overallWinner !== "A" && (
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
                      className="animate-dash"
                    />
                  </svg>
                )}
              </button>
              <button
                type="button"
                onClick={() => setOverallWinner("B")}
                className={cn(
                  "relative py-4 border transition-all duration-200 text-lg font-bold tracking-wider uppercase group overflow-hidden",
                  overallWinner === "B"
                    ? "bg-foreground text-background border-foreground"
                    : "bg-transparent text-foreground border-foreground hover:border-transparent"
                )}
              >
                B
                {overallWinner !== "B" && (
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
                      className="animate-dash"
                    />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Reference URL */}
      <section className="border-foreground pt-6 border-t-0">
        <label className="block text-xs font-bold uppercase tracking-wide text-foreground mb-3">
          REFERENCE URL
        </label>
        <input
          type="url"
          value={referenceUrl}
          onChange={(e) => setReferenceUrl(e.target.value)}
          placeholder="https://"
          className="w-full bg-transparent border-b border-foreground/30 outline-none py-2 text-sm text-foreground placeholder:text-inactive focus:border-foreground transition-colors"
        />
      </section>

      {/* Section 8: Save Button */}
      <section className="flex justify-end pt-4">
        <button
          type="button"
          onClick={handleSave}
          disabled={isSaving}
          className={cn(
            "relative w-full md:w-auto md:min-w-[200px] px-8 py-4 bg-foreground text-background font-bold uppercase tracking-wide text-sm transition-all duration-200 group overflow-hidden",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            "flex items-center justify-center gap-2"
          )}
        >
          {showSuccess ? (
            <>
              <Check className="w-5 h-5 animate-in zoom-in duration-200" />
              SAVED
            </>
          ) : isSaving ? (
            "SAVING..."
          ) : (
            "SAVE CRITIQUE"
          )}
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
              className="animate-dash"
            />
          </svg>
        </button>
      </section>
    </div>
  )
}
