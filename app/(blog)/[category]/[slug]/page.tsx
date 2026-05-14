import type { Metadata } from "next"
import Link from "next/link"
import { getPostBySlug, getPosts } from "@/lib/api"
import RelatedPosts from "@/components/blog/RelatedPosts"
import ArticleBody from "@/components/blog/ArticleBody"

interface Props {
  params: Promise<{ category: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const post = await getPostBySlug(slug)
    return {
      title: post.title,
      description: post.excerpt,
      openGraph: {
        title: post.title,
        description: post.excerpt,
        type: "article",
        publishedTime: post.publishedAt ?? undefined,
        authors: [post.author],
      },
      alternates: {
        canonical: `https://codeandthrottle.dev/${post.category.slug}/${post.slug}`,
      },
    }
  } catch {
    return { title: "Article Not Found" }
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  const related = await getPosts({ category: post.category.slug, limit: 3 })
  const relatedPosts = related.posts.filter((p) => p.slug !== post.slug).slice(0, 2)

  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : ""

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
      url: "https://codeandthrottle.dev/about",
    },
    publisher: {
      "@type": "Organization",
      name: "Code & Throttle",
      url: "https://codeandthrottle.dev",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://codeandthrottle.dev/${post.category.slug}/${post.slug}`,
    },
  }

  return (
    <main className="flex-1 py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Article header — constrained to 720px matching Stitch design */}
      <header className="max-w-[1100px] mx-auto px-6 pt-0 pb-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 font-mono text-[12px] text-[#C0C7D4] mb-6">
          <Link href="/" className="hover:text-[#E0E2EA] transition-colors">
            Home
          </Link>
          <span className="text-[#C0C7D4]">/</span>
          <Link
            href={`/${post.category.slug}`}
            className="hover:text-[#E0E2EA] transition-colors capitalize"
          >
            {post.category.name}
          </Link>
        </nav>

        {/* Category pill */}
        <div className="mb-4">
          <span
            className="inline-block font-mono text-[12px] tracking-wider px-2 py-1 border"
            style={{
              background: "#161B22",
              borderColor: "#30363D",
              color: post.category.accentColor,
            }}
          >
            {post.category.name}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-[48px] font-bold text-[#E0E2EA] leading-[1.1] tracking-[-0.02em] mb-4">
          {post.title}
        </h1>

        {/* Excerpt */}
        <p className="text-[18px] text-[#C0C7D4] leading-relaxed mb-6">
          {post.excerpt}
        </p>

        {/* Author row */}
        <div className="flex items-center gap-3 mb-0">
          <div
            className="w-10 h-10 rounded-full border flex items-center justify-center text-[13px] font-bold font-mono shrink-0"
            style={{
              background: "#161B22",
              borderColor: post.category.accentColor,
              color: post.category.accentColor,
            }}
          >
            AA
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[14px] font-medium text-[#E0E2EA]">
              {post.author}
</span>
            <span className="font-mono text-[12px] text-[#C0C7D4]">
              {publishedDate}
              {post.readTime ? ` · ${post.readTime} min read` : ""}
            </span>
          </div>
        </div>
      </header>

      {/* Full-width divider */}
      <hr className="border-t my-6" style={{ borderColor: "#30363D" }} />

      {/* Article body — 680px max */}
      <div className="max-w-[1060px] mx-auto px-6 pb-20">
        <ArticleBody html={post.content} />

        {/* Tags */}
        {post.tags.length > 0 && (
          <div
            className="mt-10 pt-6 border-t flex flex-wrap items-center gap-2"
            style={{ borderColor: "#30363D" }}
          >
            <span className="font-mono text-[12px] text-[#C0C7D4] mr-1">
              Tags:
            </span>
            {post.tags.map((tag) => (
              <span
                key={tag.id}
                className="inline-block font-mono text-[12px] uppercase tracking-wider px-2 py-1 border transition-colors"
                style={{ background: "#161B22", borderColor: "#30363D", color: "#C0C7D4" }}
              >
                {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* Related posts */}
        <RelatedPosts posts={relatedPosts} />
      </div>
    </main>
  )
}
