"use client"
import { useState } from "react"
import Link from "next/link"

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 h-16 border-b"
      style={{ background: "#101419", borderColor: "#414752" }}
    >
      <div className="max-w-[1100px] mx-auto px-6 h-full flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-[20px] font-bold tracking-tight leading-none">
          <span style={{ color: "#E0E2EA" }}>Code </span>
          <span style={{ color: "#58A6FF" }}>&amp;</span>
          <span style={{ color: "#E0E2EA" }}> Throttle</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            href="/programming"
            className="font-mono text-[13px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
          >
            Programming
          </Link>
          <Link
            href="/fpv"
            className="font-mono text-[13px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
          >
            FPV
          </Link>
          <button
            aria-label="Search"
            className="text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors cursor-pointer"
          >
            <svg
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors cursor-pointer"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {open ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu drawer */}
      {open && (
        <div
          className="md:hidden border-t px-6 py-4 flex flex-col gap-4"
          style={{ background: "#101419", borderColor: "#414752" }}
        >
          <Link
            href="/programming"
            className="font-mono text-[13px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
            onClick={() => setOpen(false)}
          >
            Programming
          </Link>
          <Link
            href="/fpv"
            className="font-mono text-[13px] text-[#C0C7D4] hover:text-[#E0E2EA] transition-colors"
            onClick={() => setOpen(false)}
          >
            FPV
          </Link>
        </div>
      )}
    </nav>
  )
}
