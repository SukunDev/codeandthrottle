import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q")?.trim()
  if (!q || q.length < 2)
    return NextResponse.json({ results: [], query: q ?? "" })

  const results = await prisma.post.findMany({
    where: {
      published: true,
      OR: [
        { title: { contains: q, mode: "insensitive" } },
        { excerpt: { contains: q, mode: "insensitive" } },
      ],
    },
    include: { category: true, tags: true },
    orderBy: { publishedAt: "desc" },
    take: 20,
  })

  return NextResponse.json({ results, query: q })
}
