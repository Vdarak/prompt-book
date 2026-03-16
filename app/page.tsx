"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { CritiqueCard } from "@/components/critique/critique-card"
import { EmptyState } from "@/components/critique/empty-state"
import type { Critique } from "@/lib/critique-types"
import { Plus } from "lucide-react"

export default function HomePage() {
  const [critiques, setCritiques] = useState<Critique[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const stored = localStorage.getItem("critiques")
    if (stored) {
      setCritiques(JSON.parse(stored))
    }
    setIsLoading(false)
  }, [])

  if (isLoading) {
    return (
      <main className="min-h-screen bg-background">
        <div className="max-w-[1400px] mx-auto px-4 py-8 md:px-8 md:py-12">
          <div className="animate-pulse flex flex-col gap-8">
            <div className="h-8 w-48 bg-foreground/10" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-48 bg-foreground/10" />
              ))}
            </div>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-[1400px] mx-auto px-4 py-8 md:px-8 md:py-12">
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold uppercase tracking-wide text-foreground">
            MODEL CRITIQUES
          </h1>
          <Link
            href="/new"
            className="group flex items-center gap-2 px-4 py-2 border border-foreground text-foreground text-sm font-semibold uppercase tracking-wide transition-all duration-200 hover:bg-foreground hover:text-background"
          >
            <Plus className="w-4 h-4" />
            <span>NEW</span>
          </Link>
        </header>

        {critiques.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {critiques.map((critique) => (
              <CritiqueCard key={critique.id} critique={critique} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
