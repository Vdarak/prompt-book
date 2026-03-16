"use client"

import { useRouter } from "next/navigation"
import { CritiqueForm } from "@/components/critique/critique-form"
import type { Critique } from "@/lib/critique-types"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function NewCritiquePage() {
  const router = useRouter()

  const handleSave = (critique: Critique) => {
    // Get existing critiques from localStorage
    const existing = localStorage.getItem("critiques")
    const critiques: Critique[] = existing ? JSON.parse(existing) : []
    
    // Add new critique
    critiques.unshift(critique)
    
    // Save back to localStorage
    localStorage.setItem("critiques", JSON.stringify(critiques))
    
    // Navigate back to home after a short delay to show success state
    setTimeout(() => {
      router.push("/")
    }, 1500)
  }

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
        
        <h1 className="text-2xl font-bold uppercase tracking-wide mb-8 text-foreground">
          NEW CRITIQUE
        </h1>
        
        <CritiqueForm onSave={handleSave} />
      </div>
    </main>
  )
}
