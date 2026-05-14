"use client"
import { useState } from "react"

interface CodeBlockProps {
  code: string
  language?: string
}

export default function CodeBlock({ code, language = "text" }: CodeBlockProps) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="relative my-6 border-l-2 rounded-sm"
      style={{ background: "#090C10", borderColor: "#58A6FF" }}
    >
      <div
        className="flex items-center justify-between px-4 py-2 border-b"
        style={{ borderColor: "#30363D" }}
      >
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#C0C7D4]">
          {language}
        </span>
        <button
          onClick={copy}
          className="font-mono text-[11px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors cursor-pointer"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[14px] font-mono text-[#E0E2EA] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  )
}
