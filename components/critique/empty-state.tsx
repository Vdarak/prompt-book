"use client"

import Link from "next/link"
import { Plus } from "lucide-react"

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-24 px-4">
      <h2 className="text-xl font-bold uppercase tracking-wide text-foreground mb-2">
        NO CRITIQUES YET
      </h2>
      <p className="text-sm text-muted-foreground mb-8">
        Start by creating your first evaluation
      </p>
      <Link
        href="/new"
        className="group relative w-16 h-16 flex items-center justify-center border-2 border-foreground bg-transparent text-foreground transition-all duration-200 hover:bg-foreground hover:text-background"
      >
        <Plus className="w-8 h-8" strokeWidth={1.5} />
      </Link>
    </div>
  )
}
