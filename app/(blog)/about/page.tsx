import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "About",
  description: "PakdeKun — software developer and FPV drone pilot from Semarang, Indonesia.",
  alternates: { canonical: "https://codeandthrottle.dev/about" },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "PakdeKun",
  url: "https://codeandthrottle.dev",
  jobTitle: "Software Developer",
  description: "Software developer and FPV drone pilot based in Semarang, Indonesia.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Semarang",
    addressRegion: "Central Java",
    addressCountry: "ID",
  },
}

const stackItems = [
  ["Language", "TypeScript, Go"],
  ["Frontend", "React, Next.js"],
  ["Backend", "Node.js, PostgreSQL"],
  ["Database", "Neon, Prisma"],
  ["Tools", "Vim, Docker, Vercel"],
] as const

const gearItems = [
  ["Frame", "iFlight Nazgul5 V3"],
  ["FC/ESC", "SpeedyBee F405 Stack"],
  ["Motors", "Emax Eco II 2306"],
  ["Camera", "DJI O3 Air Unit"],
  ["Radio", "Radiomaster TX16S"],
] as const

const timelineItems = [
  { year: "2018", text: "Started programming with Python — scraped websites for fun.", color: "#58A6FF" },
  { year: "2020", text: "Built first web app with React. Fell deep into the JavaScript ecosystem.", color: "#58A6FF" },
  { year: "2021", text: "Bought first FPV kit. Crashed it on day one. Fixed it on day two.", color: "#3DDBD9" },
  { year: "2022", text: "Started writing Go for backend services. Never looked back.", color: "#58A6FF" },
  { year: "2023", text: "Built first 5-inch freestyle quad from scratch. Actually flew it.", color: "#3DDBD9" },
  { year: "2024", text: "Started Code & Throttle. Building in public now.", color: "#58A6FF" },
]

export default function AboutPage() {
  return (
    <main className="flex-1 py-xxl">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="max-w-[1100px] mx-auto px-gutter">

        {/* Breadcrumb */}
        <nav className="font-mono text-[11px] tracking-widest text-[#C0C7D4] uppercase mb-md flex items-center gap-2">
          <Link href="/" className="hover:text-[#E0E2EA] transition-colors duration-200">Home</Link>
          <span className="text-[#414752]">→</span>
          <span className="text-[#E0E2EA]">About</span>
        </nav>

        {/* Page title */}
        <h1 className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#E0E2EA] mb-md">
          About me.
        </h1>
        <hr className="border-[#30363D] mb-xxl" />

        {/* Bio section — two columns */}
        <section className="grid grid-cols-1 md:grid-cols-12 gap-xl mb-xxl">
          {/* Left: bio text */}
          <div className="md:col-span-7 flex flex-col gap-md text-[18px] text-[#C0C7D4] leading-relaxed">
            <p>
              I&apos;m a software engineer by day and an FPV drone pilot by weekend. I started writing
              code to build things that didn&apos;t exist, and I started flying drones to see things from
              perspectives I couldn&apos;t reach.
            </p>
            <p>
              Developer and FPV pilot from Semarang, Central Java, Indonesia. I build things in code
              and in the air. This blog exists because I got tired of tutorials that explain the happy
              path. I write about code that actually ran, drones that actually flew, and problems I
              actually solved — including the ones that took way too long.
            </p>
            <p>
              I believe the best way to learn is to build something real. The best way to remember it
              is to write it down. That&apos;s this blog.
            </p>
          </div>

          {/* Right: profile card */}
          <div className="md:col-span-5 flex flex-col items-center md:items-start gap-lg pl-0 md:pl-xl border-t md:border-t-0 md:border-l border-[#30363D] pt-xl md:pt-0">
            {/* Monogram avatar */}
            <div
              className="w-48 h-48 flex items-center justify-center border border-[#30363D] transition-colors duration-300 hover:border-[#58A6FF] cursor-default"
              style={{ background: "#161B22" }}
            >
              <span className="text-[48px] font-bold tracking-tighter text-[#58A6FF]">AA</span>
            </div>

            {/* Name + meta */}
            <div className="flex flex-col gap-sm w-full">
              <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">PakdeKun</h2>
              <div className="flex items-center gap-sm font-mono text-[12px] text-[#C0C7D4]">
                <span>📍</span>
                <span>Semarang, Indonesia</span>
              </div>
              <div className="flex items-center gap-sm font-mono text-[12px] text-[#C0C7D4]">
                <span>⌨</span>
                <span>Developer · FPV Pilot</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stack & Gear */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-xl mb-xxl">
          {/* My Stack */}
          <div className="flex flex-col gap-lg">
            <h3
              className="text-[24px] font-medium leading-[1.3] flex items-center gap-md text-[#E0E2EA] border-b border-[#30363D] pb-sm"
              style={{ color: "#E0E2EA" }}
            >
              <span className="text-[#58A6FF]">&gt;_</span>
              My stack
            </h3>
            <div className="flex flex-col gap-sm">
              {stackItems.map(([label, value], i) => (
                <div
                  key={label}
                  className={`flex justify-between items-center py-sm ${i < stackItems.length - 1 ? "border-b border-[#30363D]" : ""}`}
                >
                  <span className="font-mono text-[12px] text-[#C0C7D4] uppercase tracking-wider">
                    {label}
                  </span>
                  <span className="font-mono text-[14px] text-[#E0E2EA]">{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* My Gear */}
          <div className="flex flex-col gap-lg">
            <h3
              className="text-[24px] font-medium leading-[1.3] flex items-center gap-md text-[#E0E2EA] border-b border-[#30363D] pb-sm"
            >
              <span className="text-[#3DDBD9]">✈</span>
              My gear
            </h3>
            <div className="flex flex-col gap-sm">
              {gearItems.map(([label, value], i) => (
                <div
                  key={label}
                  className={`flex justify-between items-center py-sm ${i < gearItems.length - 1 ? "border-b border-[#30363D]" : ""}`}
                >
                  <span className="font-mono text-[12px] text-[#C0C7D4] uppercase tracking-wider">
                    {label}
                  </span>
                  <span className="font-mono text-[14px] text-[#E0E2EA]">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="flex flex-col gap-lg mb-xxl">
          <h2 className="text-[32px] font-semibold leading-[1.2] text-[#E0E2EA]">
            How I got here.
          </h2>

          {/* Timeline list — year labels left of the vertical line */}
          <div className="relative flex flex-col gap-xl pl-lg border-l border-[#30363D] ml-[100px] mt-md">
            {timelineItems.map(({ year, text, color }) => (
              <div key={year} className="relative">
                {/* Year label */}
                <div
                  className="absolute -left-[100px] w-[80px] text-right font-mono text-[12px] text-[#8B919D] top-[4px] uppercase tracking-wider"
                >
                  {year}
                </div>

                {/* Timeline dot */}
                <div
                  className="absolute -left-[29px] w-[10px] h-[10px] rounded-full top-[6px] border-2 border-[#0D1117]"
                  style={{ background: color }}
                />

                {/* Content */}
                <p className="text-[16px] text-[#C0C7D4] leading-relaxed">{text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Connect */}
        <section className="flex flex-col items-center justify-center gap-lg py-xl border-t border-[#30363D] mt-xl">
          <h2 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">
            Find me elsewhere.
          </h2>
          <div className="flex flex-wrap gap-md">
            {[
              { label: "GitHub", href: "https://github.com", hoverBorder: "#58A6FF" },
              { label: "Twitter", href: "https://x.com", hoverBorder: "#58A6FF" },
              { label: "Instagram", href: "https://instagram.com", hoverBorder: "#3DDBD9" },
            ].map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-lg py-sm border border-[#30363D] bg-transparent text-[#E0E2EA] font-mono text-[12px] uppercase tracking-wider hover:border-[#58A6FF] transition-colors duration-200"
              >
                {label}
              </a>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
