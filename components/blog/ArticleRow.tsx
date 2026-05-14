"use client"

import Link from "next/link"
import type { CSSProperties } from "react"
import type { Post } from "@/lib/api"

interface ArticleRowProps {
  post: Post
}

export default function ArticleRow({ post }: ArticleRowProps) {
  const accent = post.category.accentColor

  const date = post.publishedAt
    ? new Date(post.publishedAt)
        .toLocaleDateString("en-US", { month: "short", day: "numeric" })
        .toUpperCase()
    : null

  return (
    <Link
      href={`/${post.category.slug}/${post.slug}`}
      className="group flex flex-col md:flex-row border transition-colors duration-200 mb-4 cursor-pointer"
      style={{
        background: "#161B22",
        borderColor: "#30363D",
        borderLeftWidth: "4px",
        borderLeftColor: accent,
      }}
    >
      {/* Content area */}
      <div className="flex-grow p-6 flex flex-col gap-4">
        <div>
          <h2
            className="text-[20px] font-medium text-[#E0E2EA] transition-colors duration-200 mb-2 leading-snug"
            style={{ "--accent": accent } as CSSProperties}
          >
            <span className="group-hover:text-[var(--accent)] transition-colors duration-200">
              {post.title}
            </span>
          </h2>
          <p className="text-[15px] text-[#C0C7D4] leading-relaxed line-clamp-2">
            {post.excerpt}
          </p>
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag.id}
                className="font-mono text-[11px] uppercase text-[#C0C7D4] px-2 py-1 border"
                style={{ background: "#1C2128", borderColor: "#30363D" }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Meta panel — right side */}
      <div
        className="p-6 md:border-l flex md:flex-col justify-between items-center md:items-end md:w-44 shrink-0"
        style={{ background: "#090C10", borderColor: "#30363D" }}
      >
        <div className="flex flex-col md:text-right gap-1">
          {date && (
            <span className="font-mono text-[13px] text-[#E0E2EA]">{date}</span>
          )}
          {post.readTime ? (
            <span className="font-mono text-[12px] text-[#C0C7D4]">
              {post.readTime} MIN READ
            </span>
          ) : null}
        </div>
        {/* Arrow icon — text-based, visible on md+ */}
        <span
          className="hidden md:block font-mono text-[18px] text-[#C0C7D4] mt-auto transition-colors duration-200"
          style={{ color: "#C0C7D4" }}
          aria-hidden="true"
        >
          →
        </span>
      </div>
    </Link>
  )
}
