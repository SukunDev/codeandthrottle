import { prisma } from "@/lib/prisma"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { name, email, subject, message } = body

  if (!name || !email || !subject || !message)
    return NextResponse.json({ error: "All fields required" }, { status: 400 })

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email))
    return NextResponse.json({ error: "Invalid email" }, { status: 400 })

  const record = await prisma.contactMessage.create({
    data: { name, email, subject, message },
  })

  return NextResponse.json({ success: true, id: record.id }, { status: 201 })
}
