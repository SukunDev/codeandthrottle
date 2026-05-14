"use client"

import { useState } from "react"

type FormState = {
  name: string
  email: string
  subject: string
  message: string
}

type Status = "idle" | "loading" | "success" | "error"

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "general",
    message: "",
  })
  const [status, setStatus] = useState<Status>("idle")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error("Request failed")
      setStatus("success")
      setForm({ name: "", email: "", subject: "general", message: "" })
    } catch {
      setStatus("error")
    }
  }

  const inputBase =
    "w-full bg-[#0D1117] border border-[#30363D] text-[#E0E2EA] placeholder-[#C0C7D4]/40 px-md py-sm text-[14px] leading-[1.5] focus:outline-none focus:border-[#3DDBD9] focus:ring-1 focus:ring-[#3DDBD9] transition-colors duration-200"

  return (
    <form onSubmit={handleSubmit} className="space-y-lg">
      {status === "success" && (
        <div className="p-md border border-[#3DDBD9] text-[#3DDBD9] font-mono text-[13px]">
          Message sent. I&apos;ll reply within 2–3 days.
        </div>
      )}
      {status === "error" && (
        <div className="p-md border border-red-500 text-red-400 font-mono text-[13px]">
          Something went wrong. Try emailing directly at{" "}
          <a href="mailto:hello@codeandthrottle.dev" className="underline">
            hello@codeandthrottle.dev
          </a>
          .
        </div>
      )}

      {/* Name + Email row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-lg">
        <div>
          <label
            htmlFor="name"
            className="block font-mono text-[12px] uppercase tracking-wider text-[#C0C7D4] mb-sm"
          >
            Name
          </label>
          <input
            id="name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className={inputBase}
          />
        </div>
        <div>
          <label
            htmlFor="email"
            className="block font-mono text-[12px] uppercase tracking-wider text-[#C0C7D4] mb-sm"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="your@email.com"
            className={inputBase}
          />
        </div>
      </div>

      {/* Subject */}
      <div>
        <label
          htmlFor="subject"
          className="block font-mono text-[12px] uppercase tracking-wider text-[#C0C7D4] mb-sm"
        >
          Subject
        </label>
        <select
          id="subject"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className={inputBase}
        >
          <option value="general">General Inquiry</option>
          <option value="collaboration">Collaboration</option>
          <option value="freelance">Freelance Project</option>
          <option value="fpv">Drone Talk</option>
          <option value="programming">Programming</option>
          <option value="other">Other</option>
        </select>
      </div>

      {/* Message */}
      <div>
        <label
          htmlFor="message"
          className="block font-mono text-[12px] uppercase tracking-wider text-[#C0C7D4] mb-sm"
        >
          Message
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="What's on your mind?"
          className={inputBase + " resize-none"}
        />
      </div>

      {/* Footer row */}
      <div className="flex items-center justify-between pt-sm">
        <span className="font-mono text-[12px] text-[#C0C7D4]">
          I typically reply within 2–3 days.
        </span>
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex items-center gap-sm bg-[#58A6FF] text-[#0D1117] font-mono text-[13px] font-medium px-lg py-sm hover:bg-[#A2C9FF] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === "loading" ? "Sending…" : "Send Message →"}
        </button>
      </div>
    </form>
  )
}
