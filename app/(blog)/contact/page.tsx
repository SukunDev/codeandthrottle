import type { Metadata } from "next"
import Link from "next/link"
import ContactForm from "@/components/blog/ContactForm"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with PakdeKun — collaboration, questions, or just to say hello.",
  alternates: { canonical: "https://codeandthrottle.dev/contact" },
}

export default function ContactPage() {
  return (
    <main className="flex-1 py-xxl">
      <div className="max-w-[1100px] mx-auto px-gutter">

        {/* Breadcrumb */}
        <nav className="font-mono text-[11px] tracking-widest text-[#C0C7D4] uppercase mb-md flex items-center gap-2">
          <Link href="/" className="hover:text-[#E0E2EA] transition-colors duration-200">Home</Link>
          <span className="text-[#414752]">→</span>
          <span className="text-[#E0E2EA]">Contact</span>
        </nav>

        {/* Header */}
        <header className="max-w-[1100px] mb-xl">
          <h1 className="text-[48px] font-bold leading-[1.1] tracking-[-0.02em] text-[#E0E2EA] mb-lg">
            Get in touch.
          </h1>
          <p className="text-[18px] text-[#C0C7D4] leading-relaxed">
            Whether it&apos;s a question, a collab idea, or just want to talk drones and code — I&apos;d
            love to hear from you.
          </p>
        </header>

        <hr className="border-[#30363D] mb-xl" />

        {/* Two-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-xl max-w-[900px] mb-xxl">
          {/* Left: Contact form */}
          <div className="md:col-span-7">
            <div className="bg-[#161B22] border border-[#30363D] p-lg hover:border-[#58A6FF] transition-colors duration-300">
              <ContactForm />
            </div>
          </div>

          {/* Right: Info cards */}
          <div className="md:col-span-5 flex flex-col gap-lg">
            {/* Email */}
            <div className="bg-[#161B22] border border-[#30363D] p-lg hover:border-[#58A6FF] transition-colors duration-300">
              <div className="flex items-center gap-md mb-sm text-[#C0C7D4]">
                <span className="font-mono text-[16px]">✉</span>
                <h3 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">Email</h3>
              </div>
              <a
                href="mailto:hello@codeandthrottle.dev"
                className="font-mono text-[14px] text-[#3DDBD9] hover:text-[#63F8F6] transition-colors duration-200"
              >
                hello@codeandthrottle.dev
              </a>
            </div>

            {/* Location */}
            <div className="bg-[#161B22] border border-[#30363D] p-lg hover:border-[#58A6FF] transition-colors duration-300">
              <div className="flex items-center gap-md mb-sm text-[#C0C7D4]">
                <span className="font-mono text-[16px]">📍</span>
                <h3 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">Location</h3>
              </div>
              <p className="text-[16px] text-[#E0E2EA]">Semarang, Indonesia</p>
              <p className="font-mono text-[12px] text-[#C0C7D4] mt-xs">WIB (UTC+7)</p>
            </div>

            {/* Connect */}
            <div className="bg-[#161B22] border border-[#30363D] p-lg hover:border-[#58A6FF] transition-colors duration-300">
              <div className="flex items-center gap-md mb-md text-[#C0C7D4]">
                <span className="font-mono text-[16px]">⌗</span>
                <h3 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA]">Connect</h3>
              </div>
              <div className="flex gap-md">
                {[
                  { label: "GitHub", href: "https://github.com", title: "GitHub" },
                  { label: "X", href: "https://x.com", title: "Twitter / X" },
                  { label: "IG", href: "https://instagram.com", title: "Instagram" },
                ].map(({ label, href, title }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-[#30363D] flex items-center justify-center font-mono text-[11px] text-[#E0E2EA] hover:text-[#3DDBD9] hover:border-[#3DDBD9] transition-colors duration-200"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <hr className="border-[#30363D] mb-xl" />

        {/* FAQ section */}
        <section className="max-w-[900px] mb-xxl">
          <h2 className="text-[32px] font-semibold leading-[1.2] text-[#E0E2EA] mb-lg">
            Before you write
          </h2>
          <div className="space-y-lg">
            {[
              {
                q: "Do you do freelance work?",
                a: "Not actively, but interesting projects — especially around developer tooling, FPV telemetry, or open source — are worth talking about.",
              },
              {
                q: "Can I submit a guest post?",
                a: "Not right now. This blog is intentionally personal — everything published is from my own experience.",
              },
              {
                q: "Can we collaborate on a build or fly together in Semarang?",
                a: "Yes. If you're flying locally, reach out. The more the merrier.",
              },
              {
                q: "Can you help me with my FPV setup?",
                a: "While I'd love to help everyone, time constraints mean I can't offer personalized 1-on-1 troubleshooting. Please check out my detailed build logs or head to relevant Discord communities for faster support.",
              },
            ].map(({ q, a }) => (
              <div key={q} className="border-b border-[#30363D] pb-md">
                <h3 className="text-[24px] font-medium leading-[1.3] text-[#E0E2EA] mb-sm">{q}</h3>
                <p className="text-[16px] text-[#C0C7D4] leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}
