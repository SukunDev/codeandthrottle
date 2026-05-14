"use client"

import Link from "next/link"
import type { Post } from "@/lib/api"

interface ArticleCardProps {
  post: Post
}

export default function ArticleCard({ post }: ArticleCardProps) {
  const accent = post.category.accentColor

  const date = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : null

  return (
    <Link
      href={`/${post.category.slug}/${post.slug}`}
      className="group block relative overflow-hidden border transition-colors duration-300 flex flex-col justify-between min-h-[300px]"
      style={{ background: "#161B22", borderColor: "#30363D" }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.borderColor = accent
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#30363D"
      }}
    >
      {/* Accent left bar */}
      <div
        className="absolute top-0 left-0 w-1 h-full"
        style={{ background: accent }}
      />

      {/* Top content */}
      <div className="pl-8 pr-6 pt-6 pb-0">
        {/* Category pill */}
        <span
          className="inline-block font-mono text-[11px] uppercase tracking-wider px-2 py-0.5 border mb-4"
          style={{ borderColor: accent + "4d", color: accent, background: "#101419" }}
        >
          {post.category.name}
        </span>

        {/* Title */}
        <h2
          className="font-semibold text-[20px] leading-snug text-[#E0E2EA] mb-4 transition-colors duration-200 line-clamp-3"
          style={{}}
        >
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-[14px] leading-relaxed text-[#C0C7D4] line-clamp-3 mb-4">
          {post.excerpt}
        </p>
      </div>

      {/* Footer */}
      <div
        className="pl-8 pr-6 pt-4 pb-5 border-t mt-auto"
        style={{ borderColor: "#30363D" }}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[11px] text-[#C0C7D4]">
              {date ?? "—"}
            </span>
          </div>
          <span className="font-mono text-[11px] text-[#C0C7D4] flex items-center gap-1">
            {post.readTime} min read
          </span>
        </div>
      </div>
    </Link>
  )
}
