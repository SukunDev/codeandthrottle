"use client"

import { useEffect, useRef } from "react"
import hljs from "highlight.js"
import "highlight.js/styles/github-dark-dimmed.min.css"

export default function ArticleBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!ref.current) return
    ref.current.querySelectorAll<HTMLElement>("pre code").forEach((block) => {
      hljs.highlightElement(block)
    })
  }, [html])

  return (
    <div
      ref={ref}
      className="article-body"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
