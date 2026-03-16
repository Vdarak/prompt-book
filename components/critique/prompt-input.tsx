"use client"

interface PromptInputProps {
  value: string
  onChange: (value: string) => void
}

export function PromptInput({ value, onChange }: PromptInputProps) {
  return (
    <div className="relative p-6">
      {/* Corner frame decoration */}
      <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-foreground" />
      <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-foreground" />
      <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-foreground" />
      <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-foreground" />
      
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="ENTER YOUR PROMPT"
        className="w-full min-h-[120px] bg-transparent border-none outline-none resize-none text-base leading-relaxed text-foreground placeholder:text-inactive font-sans"
        style={{ fontSize: '16px', lineHeight: '1.6' }}
      />
    </div>
  )
}
