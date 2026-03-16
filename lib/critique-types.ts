export interface Turn {
  id: string
  prompt: string
  selectedModel: "A" | "B" | null
  modelAStrengths: string
  modelBStrengths: string
  modelAWeaknesses: string
  modelBWeaknesses: string
}

export interface Critique {
  id: string
  prompt: string
  turns: Turn[]
  selectedTags: string[]
  overallComments: string
  overallWinner: "A" | "B" | null
  referenceUrl: string
  createdAt: Date
}

export function createEmptyTurn(id: string): Turn {
  return {
    id,
    prompt: "",
    selectedModel: null,
    modelAStrengths: "",
    modelBStrengths: "",
    modelAWeaknesses: "",
    modelBWeaknesses: "",
  }
}

export function createEmptyCritique(): Critique {
  return {
    id: crypto.randomUUID(),
    prompt: "",
    turns: [createEmptyTurn("turn-1")],
    selectedTags: [],
    overallComments: "",
    overallWinner: null,
    referenceUrl: "",
    createdAt: new Date(),
  }
}
