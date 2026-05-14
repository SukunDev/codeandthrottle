import Link from "next/link"
import type { Post } from "@/lib/api"

interface RelatedPostsProps {
  posts: Post[]
}

export default function RelatedPosts({ posts }: RelatedPostsProps) {
  if (!posts.length) return null

  return (
    <section className="mt-16 pt-8 border-t" style={{ borderColor: "#30363D" }}>
      <h2 className="text-[18px] font-semibold text-[#E0E2EA] mb-6">
        You might also like
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map((post) => {
          const accent = post.category.accentColor
          return (
            <Link
              key={post.id}
              href={`/${post.category.slug}/${post.slug}`}
              className="group block border p-5 transition-colors duration-200"
              style={{ background: "#161B22", borderColor: "#30363D" }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.borderColor = accent
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLAnchorElement).style.borderColor = "#30363D"
              }}
            >
              <div className="mb-2">
                <span
                  className="font-mono text-[10px] uppercase tracking-wider"
                  style={{ color: accent }}
                >
                  {post.category.name}
                </span>
              </div>
              <h3 className="text-[15px] font-medium text-[#E0E2EA] group-hover:text-white transition-colors leading-snug">
                {post.title}
              </h3>
              <p className="text-[12px] text-[#C0C7D4] mt-1.5 line-clamp-2 leading-relaxed">
                {post.excerpt}
              </p>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
