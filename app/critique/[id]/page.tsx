"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import type { Critique } from "@/lib/critique-types"
import { ArrowLeft, Trash2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface PageProps {
  params: Promise<{ id: string }>
}

export default function CritiqueDetailPage({ params }: PageProps) {
  const { id } = use(params)
  const router = useRouter()
  const [critique, setCritique] = useState<Critique | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("critiques")
    if (stored) {
      const critiques: Critique[] = JSON.parse(stored)
      const found = critiques.find((c) => c.id === id)
      setCritique(found ?? null)
    }
    setIsLoading(false)
  }, [id])

  const handleDelete = () => {
    if (!critique) return
    
    const stored = localStorage.getItem("critiques")
    if (stored) {
      const critiques: Critique[] = JSON.parse(stored)
      const filtered = critiques.filter((c) => c.id !== critique.id)
      localStorage.setItem("critiques", JSON.stringify(filtered))
      router.push("/")
    }
  }

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-[1400px] mx-auto px-4 py-8 md:px-8 md:py-12">
          <div className="animate-pulse flex flex-col gap-8">
            <div className="h-8 w-48 bg-foreground/10" />
            <div className="h-32 bg-foreground/10" />
            <div className="h-64 bg-foreground/10" />
          </div>
        </div>
      </main>
    )
  }

  if (!critique) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-[1400px] mx-auto px-4 py-8 md:px-8 md:py-12">
          <header className="flex items-center gap-4 mb-8">
            <Link
              href="/"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="uppercase tracking-wide font-semibold">Back</span>
            </Link>
          </header>
          <div className="text-center py-24">
            <h2 className="text-xl font-bold uppercase tracking-wide text-foreground mb-2">
              CRITIQUE NOT FOUND
            </h2>
            <p className="text-sm text-muted-foreground">
              This critique may have been deleted
            </p>
          </div>
        </div>
      </main>
    )
  }

  const formattedDate = new Date(critique.createdAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1400px] mx-auto px-4 py-8 md:px-8 md:py-12">
        <header className="flex items-center justify-between mb-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="uppercase tracking-wide font-semibold">Back</span>
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span className="uppercase tracking-wide font-semibold">Delete</span>
          </button>
        </header>

        <div className="flex flex-col gap-8">
          {/* Header with date and winner */}
          <div className="flex items-start justify-between">
            <div>
              <span className="font-mono text-xs text-muted-foreground uppercase tracking-wide">
                {formattedDate}
              </span>
              {critique.overallWinner && (
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    WINNER:
                  </span>
                  <span className="w-8 h-8 flex items-center justify-center text-sm font-bold bg-foreground text-background">
                    {critique.overallWinner}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Turns */}
          <section>
            <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-3">
              EVALUATION TURNS
            </h2>
            {critique.turns.map((turn, index) => (
              <div key={turn.id} className="mb-8">
                <div className="flex items-center gap-4 mb-4">
                  <span className="font-mono text-xs text-muted-foreground">
                    Turn {index + 1}
                  </span>
                  {turn.selectedModel && (
                    <span className="px-3 py-1 text-xs font-bold uppercase bg-foreground text-background">
                      Model {turn.selectedModel} Selected
                    </span>
                  )}
                </div>
                
                {/* Turn Prompt */}
                <div className="relative p-6 mb-4">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-foreground" />
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-foreground" />
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-foreground" />
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-foreground" />
                  <h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-2">
                    PROMPT
                  </h4>
                  <p className="text-base leading-relaxed text-foreground whitespace-pre-wrap">
                    {turn.prompt || "No prompt entered"}
                  </p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground">
                  <div className="bg-background p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-foreground mb-2">
                      MODEL A STRENGTHS
                    </h4>
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                      {turn.modelAStrengths || "-"}
                    </p>
                  </div>
                  <div className="bg-background p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-foreground mb-2">
                      MODEL A WEAKNESSES
                    </h4>
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                      {turn.modelAWeaknesses || "-"}
                    </p>
                  </div>
                  <div className="bg-background p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-foreground mb-2">
                      MODEL B STRENGTHS
                    </h4>
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                      {turn.modelBStrengths || "-"}
                    </p>
                  </div>
                  <div className="bg-background p-4">
                    <h4 className="text-xs font-bold uppercase tracking-wide text-foreground mb-2">
                      MODEL B WEAKNESSES
                    </h4>
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                      {turn.modelBWeaknesses || "-"}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* Tags */}
          {critique.selectedTags.length > 0 && (
            <section className="border-t border-foreground pt-6">
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-3">
                RELEVANT TAGS
              </h2>
              <div className="flex flex-wrap gap-2">
                {critique.selectedTags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wide border border-foreground text-foreground bg-foreground/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Overall Comments */}
          {critique.overallComments && (
            <section className="border-t border-foreground pt-6">
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-3">
                OVERALL COMMENTS
              </h2>
              <p className="text-sm leading-relaxed text-foreground whitespace-pre-wrap">
                {critique.overallComments}
              </p>
            </section>
          )}

          {/* Reference URL */}
          {critique.referenceUrl && (
            <section className="border-t border-foreground pt-6">
              <h2 className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-3">
                REFERENCE URL
              </h2>
              <a
                href={critique.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-foreground underline hover:text-accent transition-colors"
              >
                {critique.referenceUrl}
              </a>
            </section>
          )}
        </div>
      </div>
    </main>
  )
}
