import type { Metadata } from "next"
import Link from "next/link"
import { getPosts } from "@/lib/api"
import ArticleRow from "@/components/blog/ArticleRow"

interface Props {
  params: Promise<{ category: string }>
  searchParams: Promise<{ page?: string }>
}

const CATEGORY_META: Record<
  string,
  { name: string; description: string; accentColor: string }
> = {
  programming: {
    name: "Programming",
    description:
      "Hands-on articles about real engineering problems — web development, backend engineering, TypeScript, Go, tooling, and debugging stories from the terminal.",
    accentColor: "#58A6FF",
  },
  fpv: {
    name: "FPV",
    description:
      "Build logs, gear reviews, and flight notes — from a pilot based in Semarang.",
    accentColor: "#3DDBD9",
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { category } = await params
  const meta = CATEGORY_META[category] ?? {
    name: category,
    description: "",
    accentColor: "#58A6FF",
  }
  return {
    title: `${meta.name} — Code & Throttle`,
    description: meta.description,
    alternates: { canonical: `https://codeandthrottle.dev/${category}` },
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { category } = await params
  const { page: pageParam } = await searchParams
  const page = Number(pageParam ?? 1)
  const limit = 10

  const meta = CATEGORY_META[category] ?? {
    name: category,
    description: "",
    accentColor: "#58A6FF",
  }

  const { posts, total } = await getPosts({ category, page, limit })
  const totalPages = Math.ceil(total / limit)

  return (
    <main className="flex-1 pt-8 pb-20">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Category Hero — surface card with left border accent */}
        <section
          className="border p-12 mb-6"
          style={{ background: "#161B22", borderColor: "#30363D" }}
        >
          {/* Breadcrumb */}
          <div className="font-mono text-[12px] text-[#C0C7D4] mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[#E0E2EA] transition-colors">
              Home
            </Link>
            <span>→</span>
            <span style={{ color: meta.accentColor }}>{meta.name}</span>
          </div>

          {/* Title with left accent bar */}
          <div
            className="pl-6 mb-4 border-l-4"
            style={{ borderColor: meta.accentColor }}
          >
            <h1 className="text-[48px] font-bold text-[#E0E2EA] leading-[1.1] tracking-[-0.02em] mb-3">
              {meta.name}
            </h1>
            <p className="text-[18px] text-[#C0C7D4] leading-relaxed max-w-2xl">
              {meta.description}
            </p>
          </div>

          {/* Stats */}
          <div className="font-mono text-[13px] text-[#C0C7D4]">
            <span className="text-[#E0E2EA] font-medium">{total}</span>{" "}
            article{total !== 1 ? "s" : ""}
          </div>
        </section>

        {/* Filter/Sort Bar */}
        <div
          className="flex flex-col md:flex-row justify-between items-start md:items-center py-4 mb-12 border-b gap-4"
          style={{ borderColor: "#30363D" }}
        >
          <div className="flex gap-3 overflow-x-auto">
            <button
              className="font-mono text-[12px] uppercase tracking-wider px-4 py-2 text-[#0D1117] font-bold"
              style={{ background: meta.accentColor }}
            >
              ALL
            </button>
          </div>
          <div className="flex items-center gap-2 font-mono text-[12px] text-[#C0C7D4]">
            SORT: LATEST FIRST
          </div>
        </div>

        {/* Article list */}
        <div className="mb-20">
          {posts.length === 0 ? (
            <p className="text-[#C0C7D4] font-mono text-[14px] py-8">
              No articles yet. Check back soon.
            </p>
          ) : (
            posts.map((post) => <ArticleRow key={post.id} post={post} />)
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 font-mono text-[13px] text-[#C0C7D4]">
            {page > 1 ? (
              <Link
                href={`/${category}?page=${page - 1}`}
                className="hover:text-[#E0E2EA] transition-colors"
              >
                Previous
              </Link>
            ) : (
              <span className="opacity-40 cursor-not-allowed">Previous</span>
            )}

            <span className="mx-1" style={{ color: "#30363D" }}>
              ·
            </span>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <span key={p}>
                {p > 1 && (
                  <span className="mx-1" style={{ color: "#30363D" }}>
                    ·
                  </span>
                )}
                <Link
                  href={`/${category}?page=${p}`}
                  className="transition-colors"
                  style={
                    p === page
                      ? { color: meta.accentColor, fontWeight: 700 }
                      : { color: "#C0C7D4" }
                  }
                >
                  {p}
                </Link>
              </span>
            ))}

            <span className="mx-1" style={{ color: "#30363D" }}>
              ·
            </span>

            {page < totalPages ? (
              <Link
                href={`/${category}?page=${page + 1}`}
                className="hover:text-[#E0E2EA] transition-colors"
              >
                Next
              </Link>
            ) : (
              <span className="opacity-40 cursor-not-allowed">Next</span>
            )}
          </div>
        )}
      </div>
    </main>
  )
}
