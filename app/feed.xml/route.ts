import { NextResponse } from "next/server"

const BASE = "https://codeandthrottle.dev"

export async function GET() {
  let posts: Array<{
    title: string
    slug: string
    excerpt: string
    publishedAt: string | null
    category: { slug: string }
    tags: Array<{ name: string }>
  }> = []

  try {
    const res = await fetch(`${BASE}/api/posts?limit=20`, { cache: "no-store" })
    if (res.ok) {
      const data = await res.json()
      posts = data.posts
    }
  } catch {
    // return empty feed on error
  }

  const items = posts
    .map(
      (post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${BASE}/${post.category.slug}/${post.slug}</link>
      <guid isPermaLink="true">${BASE}/${post.category.slug}/${post.slug}</guid>
      <description><![CDATA[${post.excerpt}]]></description>
      <pubDate>${post.publishedAt ? new Date(post.publishedAt).toUTCString() : ""}</pubDate>
      ${post.tags.map((t) => `<category>${t.name}</category>`).join("\n      ")}
    </item>`
    )
    .join("\n")

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Code &amp; Throttle</title>
    <link>${BASE}</link>
    <description>From the terminal to the sky. Programming and FPV from Semarang, Indonesia.</description>
    <language>en</language>
    <atom:link href="${BASE}/feed.xml" rel="self" type="application/rss+xml"/>
    ${items}
  </channel>
</rss>`

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  })
}
