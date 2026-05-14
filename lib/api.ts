const BASE = process.env.NEXT_PUBLIC_BASE_URL ?? "http://localhost:3000"

export interface Post {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  categoryId: string
  category: Category
  tags: Tag[]
  published: boolean
  publishedAt: string | null
  readTime: number
  featured: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  slug: string
  name: string
  description: string
  accentColor: string
}

export interface Tag {
  id: string
  name: string
}

export interface PostsResponse {
  posts: Post[]
  total: number
  page: number
  limit: number
}

export interface SearchResponse {
  results: Post[]
  query: string
}

export async function getPosts(params?: {
  category?: string
  tag?: string
  page?: number
  limit?: number
  featured?: boolean
}): Promise<PostsResponse> {
  const url = new URL("/api/posts", BASE)
  if (params?.category) url.searchParams.set("category", params.category)
  if (params?.tag) url.searchParams.set("tag", params.tag)
  if (params?.page) url.searchParams.set("page", String(params.page))
  if (params?.limit) url.searchParams.set("limit", String(params.limit))
  if (params?.featured) url.searchParams.set("featured", "true")

  const res = await fetch(url.toString(), { next: { revalidate: 60 } })
  if (!res.ok) throw new Error("Failed to fetch posts")
  return res.json()
}

export async function getPostBySlug(slug: string): Promise<Post> {
  const res = await fetch(`${BASE}/api/posts/${slug}`, {
    next: { revalidate: 3600 },
  })
  if (!res.ok) throw new Error("Post not found")
  return res.json()
}

export async function getCategories(): Promise<(Category & { _count: { posts: number } })[]> {
  const res = await fetch(`${BASE}/api/categories`, { next: { revalidate: 300 } })
  if (!res.ok) throw new Error("Failed to fetch categories")
  return res.json()
}

export async function searchPosts(q: string): Promise<SearchResponse> {
  const url = new URL("/api/search", BASE)
  url.searchParams.set("q", q)
  const res = await fetch(url.toString(), { cache: "no-store" })
  if (!res.ok) throw new Error("Search failed")
  return res.json()
}

export async function submitContact(data: {
  name: string
  email: string
  subject: string
  message: string
}): Promise<{ success: boolean; id: string }> {
  const res = await fetch(`${BASE}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.error ?? "Contact submission failed")
  }
  return res.json()
}
